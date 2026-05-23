import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "../../../../../../lib/prisma";

function parseDateOnly(value: string | null): Date | null {
  if (!value) {
    return null;
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  date.setHours(0, 0, 0, 0);
  return date;
}

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  console.log("GET /api/earnings/drivers/[id] called");
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      console.log("Unauthorized: No bearer token");
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    console.log("Token:", token);
    const decoded: any = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);
    console.log("Decoded JWT:", decoded);

    if (!decoded?.uuid) {
      console.log("Invalid token: uuid missing");
      return NextResponse.json(
        { error: "Invalid token: uuid missing" },
        { status: 400 },
      );
    }

    const { id: driverId } = await context.params;
    const { searchParams } = new URL(req.url);
    const type = searchParams.get("type") || "pending";
    const dateParam = searchParams.get("date");
    console.log(
      "Driver ID:",
      driverId,
      "Type:",
      type,
      "Date Param:",
      dateParam,
    );

    const whereClause: any = {
      driverId,
    };

    if (type === "pending") {
      whereClause.status = "held_by_driver";
    } else if (type === "transferred") {
      whereClause.status = "transferred_to_admin";
    }

    if (dateParam) {
      const date = parseDateOnly(dateParam);
      if (!date) {
        console.log("Invalid date format");
        return NextResponse.json(
          { error: "Invalid date. Use YYYY-MM-DD format." },
          { status: 400 },
        );
      }
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);

      whereClause.created_at = {
        gte: date,
        lte: end,
      };
    }
    console.log("Where Clause:", whereClause);

    if (decoded.role !== "admin" && decoded.uuid !== driverId) {
      console.log("Forbidden: insufficient permissions");
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    console.log("Fetching cash transactions with where clause:", whereClause);
    const transactions = await prisma.cashTransaction.findMany({
      where: whereClause,
      include: {
        orders: true,
      },
      orderBy: {
        created_at: "desc",
      },
    });
    console.log("Fetched transactions:", transactions.length);

    const total = transactions.reduce((sum, tx) => sum + Number(tx.amount), 0);
    console.log("Calculated total:", total);

    return NextResponse.json({
      driverId,
      type,
      total,
      transactions: transactions.map((tx) => ({
        id: tx.id,
        orderId: tx.orderId,
        amount: Number(tx.amount),
        status: tx.status,
        paymentTime: tx.paymentTime,
        createdAt: tx.created_at,
        order: tx.orders
          ? {
              id: tx.orders.id,
              receiver_name: tx.orders.receiver_name,
              receiver_address: tx.orders.receiver_address,
              delivery_location: tx.orders.delivery_location,
              created_at: tx.orders.created_at,
              cash_payment_type: tx.orders.cash_payment_type,
            }
          : null,
      })),
    });
  } catch (err: any) {
    console.error("Error in /api/earnings/drivers/[id]:", err);
    return NextResponse.json(
      { error: err.message || "Failed to fetch driver cash earnings" },
      { status: 500 },
    );
  }
}
