import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
import dayjs from "dayjs";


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

      // format: Sat, 26th Nov '25 - 9:02 am
      const formattedDate = dayjs(entry.created_at).format("ddd, D MMM 'YY - h:mm a");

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

