import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function POST(req: Request) {
  try {
    const { orderId, partnerId } = await req.json();

    if (!orderId || !partnerId) {
      return NextResponse.json(
        { error: "orderId and partnerId are required" },
        { status: 400 }
      );
    }

    // -----------------------------------
    // Fetch Order
    // -----------------------------------
    const order = await prisma.orders.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // -----------------------------------
    // Permission Check
    // -----------------------------------
    if (order.deliveryPartnerID !== partnerId) {
      return NextResponse.json(
        { error: "You are not the assigned delivery partner for this order" },
        { status: 403 }
      );
    }

    // -----------------------------------
    // Status Validation
    // -----------------------------------
    if (order.status !== "outForDelivery") {
      return NextResponse.json(
        {
          error: `Cannot complete delivery. Current status: ${order.status}`,
        },
        { status: 400 }
      );
    }

    // -----------------------------------
    // Mark Delivered
    // -----------------------------------
    const updatedOrder = await prisma.orders.update({
      where: { id: orderId },
      data: {
        status: "delivered",
      },
    });

    // -----------------------------------
    // Create status history entry
    // -----------------------------------
    await prisma.orderstatus.create({
      data: {
        order_id: orderId,
        status: "delivered",
        description: "Order successfully delivered",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Order marked as delivered",
      order: updatedOrder,
    });

  } catch (err: any) {
    console.error("Complete Delivery Error:", err);
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}
