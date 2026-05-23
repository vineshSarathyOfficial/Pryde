import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function POST(req: Request) {
  try {
    const { orderId, partnerId } = await req.json();

    if (!orderId || !partnerId) {
      return NextResponse.json(
        { error: "orderId and partnerId required" },
        { status: 400 },
      );
    }

    // Fetch order
    const order = await prisma.orders.findUnique({
      where: { id: orderId },
    });

    if (!order)
      return NextResponse.json({ error: "Order not found" }, { status: 404 });

    // Ensure this partner is the delivery partner
    if (order.deliveryPartnerID !== partnerId) {
      return NextResponse.json(
        { error: "You are not the delivery partner for this order" },
        { status: 403 },
      );
    }

    // Ensure status is valid
    if (!["handoffCompleted", "inTransit"].includes(order.status)) {
      return NextResponse.json(
        { error: `Cannot start delivery. Current status: ${order.status}` },
        { status: 400 },
      );
    }

    // Update order → outForDelivery
    const updatedOrder = await prisma.orders.update({
      where: { id: orderId },
      data: { status: "outForDelivery" },
    });

    // Create history row
    await prisma.orderstatus.create({
      data: {
        order_id: orderId,
        status: "outForDelivery",
        description: "Delivery partner started delivery",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Delivery started",
      order: updatedOrder,
    });
  } catch (err: any) {
    console.error("Start Delivery Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
