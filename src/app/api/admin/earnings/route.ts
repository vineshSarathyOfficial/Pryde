import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "../../../../../lib/prisma";

interface AdminEarningsSummary {
  totalCollected: number;
  pickupCollected: number;
  deliveryCollected: number;
}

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
    const partnerId = searchParams.get("partnerId");
    const fromParam = searchParams.get("from");
    const toParam = searchParams.get("to");

    if (!partnerId || !fromParam || !toParam) {
      return NextResponse.json(
        { error: "partnerId, from, and to are required." },
        { status: 400 }
      );
    }

    const fromDate = parseDateOnly(fromParam);
    const toDate = parseDateOnly(toParam);

    if (!fromDate || !toDate) {
      return NextResponse.json(
        { error: "Invalid date range. Use YYYY-MM-DD format." },
        { status: 400 }
      );
    }

    if (fromDate > toDate) {
      return NextResponse.json(
        { error: "`from` date cannot be after `to` date." },
        { status: 400 }
      );
    }

    const rangeStart = fromDate;
    const rangeEnd = new Date(toDate);
    rangeEnd.setHours(23, 59, 59, 999);

    const orders = await prisma.orders.findMany({
      where: {
        cash_collected: true,
        payment_method: "Cash",
        created_at: {
          gte: rangeStart,
          lte: rangeEnd,
        },
        OR: [
          { pickupPartnerID: partnerId },
          { deliveryPartnerID: partnerId },
        ],
      },
    });

    let pickupCollected = 0;
    let deliveryCollected = 0;

    for (const order of orders) {
      const amount = order.amount ? Number(order.amount) : 0;
      if (amount <= 0) {
        continue;
      }

      const isPickup = order.pickupPartnerID === partnerId;
      const isDelivery = order.deliveryPartnerID === partnerId;

      if (!isPickup && !isDelivery) {
        continue;
      }

      if (isPickup && isDelivery) {
        pickupCollected += amount;
        continue;
      }

      if (isPickup) {
        pickupCollected += amount;
      } else if (isDelivery) {
        deliveryCollected += amount;
      }
    }

    const summary: AdminEarningsSummary = {
      totalCollected: pickupCollected + deliveryCollected,
      pickupCollected,
      deliveryCollected,
    };

    return NextResponse.json({ summary });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to fetch earnings" },
      { status: 500 }
    );
  }
}

