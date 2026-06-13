import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";

dayjs.extend(utc);
dayjs.extend(timezone);

function formatDate(dateString: any): string {
  if (!dateString) return "";

  return dayjs
    .utc(dateString)
    .tz("Asia/Kolkata")
    .format("ddd, D MMM YY - h:mm A");
}
export async function POST(req: Request) {
  try {
    const { orderId } = await req.json();

    if (!orderId) {
      return NextResponse.json(
        { error: "orderId is required" },
        { status: 400 },
      );
    }

    const order = await prisma.orders.findUnique({
      where: { id: orderId },
      include: {
        orderstatus: { orderBy: { created_at: "asc" } },
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // ------------------------------
    //  UI LABEL MAPPING
    // ------------------------------
    const statusLabelMap: Record<string, string> = {
      "Order Confirmed": "Order Confirmed",
      yetToPickUp: "Order Confirmed",
      pickingUp: "Pickup Started",
      pickedUp: "Picked Up",
      inTransit: "In Transit",
      handoffCompleted: "Received at Hub",
      outForDelivery: "Out for Delivery",
      delivered: "Delivered",
    };

    const allowedStatusKeys = new Set(Object.keys(statusLabelMap));
    // console.log(order.orderstatus)
    const allowedStatuses = order.orderstatus.filter((entry) =>
      allowedStatusKeys.has(entry.status),
    );

    const normalizedStatuses = allowedStatuses.filter((entry, index, arr) => {
      const currentLabel = statusLabelMap[entry.status] ?? entry.status;
      const previousLabel =
        index === 0
          ? null
          : (statusLabelMap[arr[index - 1].status] ?? arr[index - 1].status);

      return currentLabel !== previousLabel;
    });

    const trackingSteps = normalizedStatuses.map((entry, index) => {
      const statusKey = entry.status;
      const prettyLabel = statusLabelMap[statusKey] ?? statusKey;
      const formattedDate = formatDate(entry?.created_at);

      return {
        id: index + 1,
        stepLabel: prettyLabel,
        stepDescription: formattedDate,
        completed:
          statusKey === "delivered" || index < normalizedStatuses.length - 1,
      };
    });

    return NextResponse.json({
      success: true,
      data: {
        steps: trackingSteps,
        orderInfo: {
          id: order.id,
          package_type: order.package_type,
          sender_address: order.sender_address,
          receiver_address: order.receiver_address,
          created_at: formatDate(order.created_at),
          status: order.status,
        },
      },
    });
  } catch (err: any) {
    console.error("Track steps error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
