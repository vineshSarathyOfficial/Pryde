import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';

dayjs.extend(utc);
dayjs.extend(timezone);


export function formatDate(dateString: any): string {
  if (!dateString) return '';

  return dayjs.utc(dateString)
    .tz('Asia/Kolkata')
    .format('ddd, D MMM YY - h:mm A');
}
export async function POST(req: Request) {
  try {
    const { orderId } = await req.json();

    if (!orderId) {
      return NextResponse.json({ error: "orderId is required" }, { status: 400 });
    }

    const order = await prisma.orders.findUnique({
      where: { id: orderId },
      include: {
        orderstatus: { orderBy: { created_at: "asc" } },
      },
    });
    console.log(order)

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // ------------------------------
    //  UI LABEL MAPPING
    // ------------------------------
    const statusLabelMap: any = {
      "Order Confirmed": "Order Confirmed",
      'yetToPickUp': "Order Confirmed",
      "pickingUp": "Pickup Started",
      "pickedUp": "Picked Up",
      "handoffCompleted": "Received at Hub",
      "outForDelivery": "Out for Delivery",
      "delivered": "Delivered",
    };

    const trackingSteps = order.orderstatus.map((entry, index) => {
      const statusKey = entry.status;
      const prettyLabel = statusLabelMap[statusKey] || statusKey;

      const formattedDate = formatDate(entry?.created_at);
      console.log(formattedDate)
      const isDelivered = statusKey === "delivered";

      return {
        id: index + 1,
        stepLabel: prettyLabel,
        stepDescription: formattedDate,
        completed: isDelivered || index < order.orderstatus.length - 1
      };
    });

    return NextResponse.json({
      success: true,
      data: { steps: trackingSteps },
    });

  } catch (err: any) {
    console.error("Track steps error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}

