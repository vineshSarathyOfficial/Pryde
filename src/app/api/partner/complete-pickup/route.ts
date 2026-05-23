import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";
import { CashTransactionService } from "../../../services/cashTransactionService";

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
    // 2. VALIDATE: Only pickup partner can complete pickup
    // ---------------------------------------------------
    if (order.pickupPartnerID !== partnerId) {
      return NextResponse.json(
        { error: "You are not assigned as the pickup partner" },
        { status: 403 },
      );
    }

    // ---------------------------------------------------
    // 3. VALIDATE STATUS
    // ---------------------------------------------------
    if (order.status !== "pickingUp") {
      return NextResponse.json(
        { error: "Pickup has not been started yet" },
        { status: 400 },
      );
    }

    // ---------------------------------------------------
    // 4. DETERMINE HANDOFF (Critical)
    // ---------------------------------------------------
    const requiresHandoff = order.pickupPartnerID !== order.deliveryPartnerID;

    // ---------------------------------------------------
    // 5. UPDATE ORDER → pickedUp
    // ---------------------------------------------------
    const updateData: any = {
      status: requiresHandoff ? "pickedUp" : "inTransit",
    };

    if (order.payment_method === "Cash" && order.cash_payment_type === "COP") {
      // updateData.cash_collected = true;
      console.log(
        `Order ${orderId}: Setting cash_collected to true for COP cash payment.`,
      );
    }

    const updatedOrder = await prisma.orders.update({
      where: { id: orderId },
      data: updateData,
    });
    console.log(
      `Order ${orderId} updated. New status: ${updatedOrder.status}, cash_collected: ${updatedOrder.cash_collected}`,
    );

    // ---------------------------------------------------
    // 6. RECORD HISTORY ENTRY
    // ---------------------------------------------------
    await prisma.orderstatus.create({
      data: {
        order_id: orderId,
        status: requiresHandoff ? "pickedUp" : "inTransit",
        description: requiresHandoff
          ? "Parcel picked up. Handoff to next partner required."
          : "Parcel picked up. Same partner will deliver.",
      },
    });

    // ---------------------------------------------------
    // 7. CREATE CASH TRANSACTION IF APPLICABLE
    // ---------------------------------------------------
    if (
      order.payment_method === "Cash" &&
      (order.pickupPartnerID || order.deliveryPartnerID)
    ) {
      await CashTransactionService.handleOrderStatusChange(orderId, "pickedUp");
    }

    return NextResponse.json({
      success: true,
      message: requiresHandoff
        ? "Pickup completed. Handoff required."
        : "Pickup completed. Same partner will deliver.",
      requiresHandoff,
      order: updatedOrder,
    });
  } catch (err: any) {
    console.error("Pickup Complete Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
