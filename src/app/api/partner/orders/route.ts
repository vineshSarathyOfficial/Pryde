import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";
import { CashTransactionService } from "../../../services/cashTransactionService";

export async function POST(req: Request) {
  try {
    const { partnerId } = await req.json();

    if (!partnerId) {
      return NextResponse.json(
        { error: "partnerId is required" },
        { status: 400 }
      );
    }

    // ------------------------------------------
    // FETCH PARTNER PROFILE
    // ------------------------------------------
    const partner = await prisma.profiles.findUnique({
      where: { id: partnerId },
    });

    if (!partner) {
      return NextResponse.json(
        { error: "Partner not found" },
        { status: 404 }
      );
    }

    // ---------------------------------------------------------
    // 🟦 PICKUP JOBS (Pickup Partner Only)
    // ---------------------------------------------------------
    const pickupJobs = await prisma.orders.findMany({
      where: {
        pickupPartnerID: partnerId,
        status: {
          in: ["yetToPickUp", "pickingUp"],
        },
      },
      orderBy: { created_at: "asc" },
    });

    // ---------------------------------------------------------
    // 🟩 DELIVERY JOBS (Delivery Partner Only)
    // Includes handoff + delivery stages
    // ---------------------------------------------------------
    const deliveryJobs = await prisma.orders.findMany({
      where: {
        deliveryPartnerID: partnerId,
        status: {
          in: [
            "pickedUp",          // waiting for handoff
            "handoffCompleted",  // received parcel
            "inTransit",         // delivery started
            "delivering",        // going to receiver
            // "delivered",         // completed (optional)
            "outForDelivery",    // delivery partner has left
          ],
        },
      },
      orderBy: { created_at: "asc" },
    });

    return NextResponse.json({
      pickup: pickupJobs,
      delivery: deliveryJobs,
      totalPickup: pickupJobs.length,
      totalDelivery: deliveryJobs.length,
    });

  } catch (err: any) {
    console.log("Fetch partner orders error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}


// put method for updating all fields of an order
export async function PUT(req: Request) {
  try {
    const order = await req.json();

    const orderToUpdate = await prisma.orders.findUnique({
      where: { id: order.id },
    });

    if (!orderToUpdate) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    const updatedOrder = await prisma.orders.update({
      where: { id: order.id },
      data: order,
    });

    return NextResponse.json({
      message: "Order updated successfully",
      order: updatedOrder,
      success: true,
    });
  } catch (err: any) {
    console.log(err);
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}

// ------------------------------------------
// CANCEL ORDER
// ------------------------------------------
export async function DELETE(req: Request) {
  try {
    const { orderId, reason } = await req.json();
    

    if (!orderId || !reason) {
      return NextResponse.json(
        { error: "orderId and reason are required" },
        { status: 400 }
      );
    }

    // ------------------------------------------
    // UPDATE ORDER STATUS
    // ------------------------------------------
    const updatedOrder = await prisma.orders.update({
      where: { id: orderId },
      data: {
        status: "cancelled",
      },
    });
    
    // ------------------------------------------
    // CREATE CANCELLED ORDER REASON
    // ------------------------------------------
    await prisma.orderstatus.create({
      data: {
        order_id: orderId,
        status: "cancelled",
        description: reason,
      },
    });

    await CashTransactionService.handleOrderCancellation(orderId);

    return NextResponse.json({
      message: "Order cancelled successfully",
      order: updatedOrder,
      success: true,
    });
  } catch (err: any) {
    console.log(err);
    return NextResponse.json(
      { error: err.message },
      { status: 500 }
    );
  }
}
