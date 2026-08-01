import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function POST(req: Request) {
  try {
    const { orderId, partnerId } = await req.json();

    if (!orderId || !partnerId) {
      return NextResponse.json(
        { error: "orderId and partnerId are required" },
        { status: 400 },
      );
    }

    // ---------------------------------------------------
    // 1. FETCH ORDER
    // ---------------------------------------------------
    const order = await prisma.orders.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // ---------------------------------------------------
    // 2. VALIDATE: Only pickup partner can handoff
    // ---------------------------------------------------
    // if (order.pickupPartnerID !== partnerId) {
    //   return NextResponse.json(
    //     { error: "You are not assigned as the pickup partner" },
    //     { status: 403 }
    //   );
    // }

    // ---------------------------------------------------
    // 3. VALIDATE ORDER STATUS
    // ---------------------------------------------------
    if (order.status !== "pickedUp" && order.status !== "received-at-hub") {
      return NextResponse.json(
        { error: "Order must be picked up or received at hub before handoff" },
        { status: 400 },
      );
    }

    // ---------------------------------------------------
    // 4. FIND DELIVERY PARTNER PROFILE
    // ---------------------------------------------------
    // const deliveryPartner = await prisma.profiles.findUnique({
    //   where: { id: order.deliveryPartnerID ?? undefined },
    // });

    // if (!deliveryPartner) {
    //   return NextResponse.json(
    //     { error: "Delivery partner not found" },
    //     { status: 404 }
    //   );
    // }

    // ---------------------------------------------------
    // 5. UPDATE ORDER STATUS → handoffCompleted
    // ---------------------------------------------------
    const updatedOrder = await prisma.orders.update({
      where: { id: orderId },
      data: {
        status: "inTransit",
      },
    });

    // ---------------------------------------------------
    // 6. HISTORY ENTRY
    // ---------------------------------------------------
    await prisma.orderstatus.create({
      data: {
        order_id: orderId,
        status: "inTransit",
        description:
          order.status === "received-at-hub"
            ? `Package collected from Hub by delivery partner (${order.deliveryPartner}).`
            : `Package handed off to delivery partner (${order.deliveryPartner}).`,
      },
    });

    return NextResponse.json({
      success: true,
      message: `Handoff completed successfully from ${order.pickupPartner}`,
      order: updatedOrder,
    });
  } catch (err: any) {
    console.error("Handoff Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
