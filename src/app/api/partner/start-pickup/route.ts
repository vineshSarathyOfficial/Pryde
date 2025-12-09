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

    // ---------------------------------------------------
    // 1. FETCH ORDER
    // ---------------------------------------------------
    const order = await prisma.orders.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    // ---------------------------------------------------
    // 2. VALIDATE: Only pickup partner can start pickup
    // ---------------------------------------------------
    if (order.pickupPartnerID !== partnerId) {
      return NextResponse.json(
        { error: "You are not assigned as the pickup partner" },
        { status: 403 }
      );
    }

    // ---------------------------------------------------
    // 3. DETERMINE IF HANDOFF IS REQUIRED
    // ---------------------------------------------------
    const requiresHandoff =
      order.pickupPartnerID !== order.deliveryPartnerID;

    // ---------------------------------------------------
    // 4. UPDATE ORDER → pickingUp
    // ---------------------------------------------------
    const updatedOrder = await prisma.orders.update({
      where: { id: orderId },
      data: {
        status: "pickingUp",
      },
    });

    // ---------------------------------------------------
    // 5. ADD ORDER HISTORY
    // ---------------------------------------------------
    await prisma.orderstatus.create({
      data: {
        order_id: orderId,
        status: "pickingUp",
        description: requiresHandoff
          ? "Pickup started. Will handoff to another partner."
          : "Pickup started. Same partner will deliver.",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Pickup started",
      requiresHandoff,
      order: updatedOrder,
    });

  } catch (err: any) {
    console.error("Start Pickup Error:", err);
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}

