import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "../../../../../lib/prisma";

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);

    if (!decoded?.uuid || decoded.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { orderId } = await req.json();

    if (!orderId) {
      return NextResponse.json(
        { error: "orderId is required" },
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
    // 2. VALIDATE STATUS
    // ---------------------------------------------------
    if (order.status !== "pickedUp") {
      return NextResponse.json(
        {
          error: `Cannot receive at hub. Order status must be 'pickedUp'. Current status: ${order.status}`,
        },
        { status: 400 },
      );
    }

    // ---------------------------------------------------
    // 3. UPDATE ORDER → received-at-hub
    // ---------------------------------------------------
    const updatedOrder = await prisma.orders.update({
      where: { id: orderId },
      data: {
        status: "received-at-hub",
      },
    });

    // ---------------------------------------------------
    // 4. RECORD HISTORY ENTRY
    // ---------------------------------------------------
    await prisma.orderstatus.create({
      data: {
        order_id: orderId,
        status: "received-at-hub",
        description: "Parcel checked in and received at Hub by Admin.",
      },
    });

    return NextResponse.json({
      success: true,
      message: "Order received at Hub successfully",
      order: updatedOrder,
    });
  } catch (err: any) {
    console.error("Hub Receive Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
