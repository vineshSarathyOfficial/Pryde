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

export async function GET(req: NextRequest) {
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

    const { searchParams } = new URL(req.url);
    const dateParam = searchParams.get("date");

    const whereClause: any = {
      status: "held_by_driver",
    };

    if (dateParam) {
      const date = parseDateOnly(dateParam);
      if (!date) {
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

    const transactions = await prisma.cashTransaction.findMany({
      where: whereClause,
      include: {
        driver: true,
        orders: true,
      },
      orderBy: {
        created_at: "desc",
      },
    });

    const byDriver: Record<
      string,
      {
        driverId: string;
        driverName: string | null;
        totalPending: number;
        orders: {
          transactionId: string;
          orderId: string;
          amount: number;
          status: string;
          createdAt: Date | null;
        }[];
      }
    > = {};

    for (const tx of transactions) {
      const driverId = tx.driverId;
      if (!byDriver[driverId]) {
        byDriver[driverId] = {
          driverId,
          driverName: tx.driver?.full_name || tx.driver?.phone || null,
          totalPending: 0,
          orders: [],
        };
      }
      byDriver[driverId].totalPending += Number(tx.amount);
      byDriver[driverId].orders.push({
        transactionId: tx.id,
        orderId: tx.orderId,
        amount: Number(tx.amount),
        status: tx.status,
        createdAt: tx.created_at,
      });
    }

    return NextResponse.json({
      drivers: Object.values(byDriver),
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to fetch pending driver cash" },
      { status: 500 },
    );
  }
}
