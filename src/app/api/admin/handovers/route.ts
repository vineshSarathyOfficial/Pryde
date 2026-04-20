import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "../../../../../lib/prisma";

interface HandoverPayload {
  partnerId: string;
  amount: number;
  forDate: string;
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
    const fromParam = searchParams.get("from");
    const toParam = searchParams.get("to");
    const partnerIdFilter = searchParams.get("partnerId");

    let rangeStart: Date | null = null;
    let rangeEnd: Date | null = null;

    if (fromParam && toParam) {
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

      rangeStart = fromDate;
      rangeEnd = new Date(toDate);
      rangeEnd.setHours(23, 59, 59, 999);
    }

    const handovers = await prisma.orderstatus.findMany({
      where: {
        status: "cashHandover",
        ...(rangeStart && rangeEnd
          ? {
              created_at: {
                gte: rangeStart,
                lte: rangeEnd,
              },
            }
          : {}),
      },
      orderBy: {
        created_at: "desc",
      },
    });

    const parsed = handovers
      .map((entry) => {
        let payload: HandoverPayload | null = null;
        try {
          payload = entry.description ? (JSON.parse(entry.description) as HandoverPayload) : null;
        } catch {
          payload = null;
        }
        if (!payload) {
          return null;
        }
        if (partnerIdFilter && payload.partnerId !== partnerIdFilter) {
          return null;
        }

        return {
          id: entry.id,
          partnerId: payload.partnerId,
          amount: payload.amount,
          forDate: payload.forDate,
          createdAt: entry.created_at ? entry.created_at.toISOString() : null,
        };
      })
      .filter((item) => item !== null);

    return NextResponse.json({ handovers: parsed });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to fetch handovers" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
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

    const body = (await req.json()) as HandoverPayload;
    const { partnerId, amount, forDate } = body;

    if (!partnerId || !amount || !forDate) {
      return NextResponse.json(
        { error: "partnerId, amount and forDate are required." },
        { status: 400 }
      );
    }

    const parsedDate = parseDateOnly(forDate);
    if (!parsedDate) {
      return NextResponse.json(
        { error: "Invalid forDate. Use YYYY-MM-DD format." },
        { status: 400 }
      );
    }

    const payload: HandoverPayload = {
      partnerId,
      amount,
      forDate,
    };

    const statusEntry = await prisma.orderstatus.create({
      data: {
        order_id: null,
        status: "cashHandover",
        description: JSON.stringify(payload),
      },
    });

    return NextResponse.json(
      {
        success: true,
        handover: {
          id: statusEntry.id,
          partnerId,
          amount,
          forDate,
          createdAt: statusEntry.created_at,
        },
      },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to record cash handover" },
      { status: 500 }
    );
  }
}

