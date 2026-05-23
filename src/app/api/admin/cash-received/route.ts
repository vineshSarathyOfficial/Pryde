import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";
import jwt from "jsonwebtoken";
import { parseDateOnly } from "../../../utils/utils";

export async function GET(req: NextRequest) {
  console.log("GET /api/admin/cash-received called");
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

    if (decoded.role !== "admin") {
      console.log("Forbidden: Not an admin");
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const dateParam = searchParams.get("date");
    console.log("Date Param:", dateParam);

    const whereClause: any = {
      status: "transferred_to_admin",
    };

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

      whereClause.transferTime = {
        gte: date,
        lte: end,
      };
    }
    console.log("Where Clause:", whereClause);

    const transactions = await prisma.cashTransaction.findMany({
      where: whereClause,
      include: {
        orders: {
          select: {
            id: true,
            receiver_name: true,
            receiver_address: true,
            delivery_location: true,
            created_at: true,
          },
        },
        driver: {
          select: {
            id: true,
            full_name: true,
            phone: true,
          },
        },
      },
      orderBy: {
        transferTime: "desc",
      },
    });
    console.log("Fetched transferred transactions:", transactions.length);

    const cashReceived = transactions.map((tx) => ({
      transactionId: tx.id,
      orderId: tx.orderId,
      driverId: tx.driverId,
      driverName: tx.driver?.full_name || tx.driver?.phone || tx.driverId,
      amount: Number(tx.amount),
      transferTime: tx.transferTime,
      order: tx.orders
        ? {
            id: tx.orders.id,
            receiver_name: tx.orders.receiver_name,
            receiver_address: tx.orders.receiver_address,
            delivery_location: tx.orders.delivery_location,
            created_at: tx.orders.created_at,
          }
        : null,
    }));

    return NextResponse.json({ cashReceived });
  } catch (err: any) {
    console.error("Error in /api/admin/cash-received:", err);
    return NextResponse.json(
      { error: err.message || "Failed to fetch cash received" },
      { status: 500 },
    );
  }
}
