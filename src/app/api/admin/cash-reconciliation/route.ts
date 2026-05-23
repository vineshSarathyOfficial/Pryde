import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "../../../../../lib/prisma";

function parseDateOnly(value: string | null): Date | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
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
    const fromParam = searchParams.get("from");
    const toParam = searchParams.get("to");
    const driverId = searchParams.get("driverId");
    const page = Math.max(1, Number(searchParams.get("page") || "1"));
    const pageSize = Math.min(
      100,
      Math.max(1, Number(searchParams.get("pageSize") || "50")),
    );

    const fromDate =
      parseDateOnly(fromParam) ||
      parseDateOnly(toParam) ||
      parseDateOnly(new Date().toISOString().slice(0, 10));
    const toDate = parseDateOnly(toParam) || fromDate;

    if (!fromDate || !toDate) {
      return NextResponse.json(
        { error: "Invalid date. Use YYYY-MM-DD format." },
        { status: 400 },
      );
    }

    const toEnd = new Date(toDate);
    toEnd.setHours(23, 59, 59, 999);

    const baseWhere: any = {
      status: { in: ["held_by_driver", "transferred_to_admin"] },
      paymentTime: { gte: fromDate, lte: toEnd },
    };

    if (driverId) {
      baseWhere.driverId = driverId;
    }

    const pendingWhere: any = {
      ...baseWhere,
      status: "held_by_driver",
    };

    const [allForRange, pendingCount, pendingTransactions] = await Promise.all([
      prisma.cashTransaction.findMany({
        where: baseWhere,
        select: { amount: true },
      }),
      prisma.cashTransaction.count({
        where: pendingWhere,
      }),
      prisma.cashTransaction.findMany({
        where: pendingWhere,
        include: {
          driver: { select: { id: true, full_name: true, phone: true } },
          orders: {
            select: {
              id: true,
              cash_payment_type: true,
              receiver_address: true,
              created_at: true,
            },
          },
        },
        orderBy: { paymentTime: "desc" },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
    ]);

    const totalCollected = allForRange.reduce(
      (sum, row) => sum + Number(row.amount),
      0,
    );
    const pendingTotal = pendingTransactions.reduce(
      (sum, tx) => sum + Number(tx.amount),
      0,
    );

    return NextResponse.json({
      range: {
        from: fromDate.toISOString(),
        to: toEnd.toISOString(),
      },
      filter: {
        driverId: driverId || null,
      },
      summary: {
        totalCollected,
        pendingTotal,
      },
      pending: {
        totalCount: pendingCount,
        page,
        pageSize,
        rows: pendingTransactions.map((tx) => ({
          transactionId: tx.id,
          orderId: tx.orderId,
          amount: Number(tx.amount),
          paymentTime: tx.paymentTime,
          collector: {
            id: tx.driverId,
            name: tx.driver?.full_name || tx.driver?.phone || tx.driverId,
          },
          order: tx.orders
            ? {
                id: tx.orders.id,
                cash_payment_type: tx.orders.cash_payment_type,
                receiver_address: tx.orders.receiver_address,
                created_at: tx.orders.created_at,
              }
            : null,
        })),
      },
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to fetch cash reconciliation" },
      { status: 500 },
    );
  }
}
