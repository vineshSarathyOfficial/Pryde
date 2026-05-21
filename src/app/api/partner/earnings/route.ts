import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import prisma from "../../../../../lib/prisma";

type RoleKey = "pickup" | "delivery";

interface EarningsBucket {
  orderCount: number;
  deliveryFees: number;
  commission: number;
  tips: number;
}

interface RoleEarningsSummary {
  role: RoleKey;
  today: EarningsBucket;
  total: EarningsBucket;
}

interface EarningsTrendPoint {
  date: string;
  pickupEarnings: number;
  deliveryEarnings: number;
  totalEarnings: number;
}

interface EarningsOrderEntry {
  orderId: string;
  amount: number;
  createdAt: string;
  status: string;
  role: RoleKey;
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

function formatDateKey(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createEmptyBucket(): EarningsBucket {
  return {
    orderCount: 0,
    deliveryFees: 0,
    commission: 0,
    tips: 0,
  };
}

function addToBucket(bucket: EarningsBucket, amount: number) {
  bucket.orderCount += 1;
  bucket.deliveryFees += amount;
  bucket.commission += amount;
}

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);

    if (!decoded?.uuid) {
      return NextResponse.json({ error: "Invalid token: uuid missing" }, { status: 400 });
    }

    if (decoded.role !== "delivery_partner" && decoded.role !== "admin") {
      return NextResponse.json(
        { error: "Forbidden: insufficient permissions" },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(req.url);
    const fromParam = searchParams.get("from");
    const toParam = searchParams.get("to");

    if (!fromParam || !toParam) {
      return NextResponse.json(
        { error: "Both from and to dates are required." },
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

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date(todayStart);
    todayEnd.setHours(23, 59, 59, 999);

    const partnerId = decoded.uuid as string;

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

    if (!orders.length) {
      const emptyPickup = createEmptyBucket();
      const emptyDelivery = createEmptyBucket();

      return NextResponse.json({
        summaries: [
          { role: "pickup", today: emptyPickup, total: emptyPickup },
          { role: "delivery", today: emptyDelivery, total: emptyDelivery },
        ],
        trend: [] as EarningsTrendPoint[],
        orders: {
          pickup: [] as EarningsOrderEntry[],
          delivery: [] as EarningsOrderEntry[],
        },
      });
    }

    const pickupToday = createEmptyBucket();
    const pickupTotal = createEmptyBucket();
    const deliveryToday = createEmptyBucket();
    const deliveryTotal = createEmptyBucket();

    const trendByDate: Record<string, { pickup: number; delivery: number }> = {};
    const ordersByRole: { pickup: EarningsOrderEntry[]; delivery: EarningsOrderEntry[] } = {
      pickup: [],
      delivery: [],
    };

    for (const order of orders) {
      if (!order.created_at) {
        continue;
      }

      const createdAt = new Date(order.created_at);
      const dateKey = formatDateKey(createdAt);

      const amount = order.amount ? Number(order.amount) : 0;
      if (amount <= 0) {
        continue;
      }

      const isToday =
        createdAt.getTime() >= todayStart.getTime() &&
        createdAt.getTime() <= todayEnd.getTime();

      const isPickup = order.pickupPartnerID === partnerId;
      const isDelivery = order.deliveryPartnerID === partnerId;

      if (!isPickup && !isDelivery) {
        continue;
      }

      const primaryRole: RoleKey =
        isPickup && isDelivery ? "pickup" : isPickup ? "pickup" : "delivery";

      // New logic to correctly attribute earnings based on cash_payment_type
      if (order.cash_payment_type === "COP" && isPickup) {
        addToBucket(pickupTotal, amount);
        if (isToday) {
          addToBucket(pickupToday, amount);
        }
        if (!trendByDate[dateKey]) {
          trendByDate[dateKey] = { pickup: 0, delivery: 0 };
        }
        trendByDate[dateKey].pickup += amount;
        ordersByRole.pickup.push({
          orderId: order.id,
          amount,
          createdAt: createdAt.toISOString(),
          status: order.status,
          role: "pickup",
        });
      } else if (order.cash_payment_type === "COD" && isDelivery) {
        addToBucket(deliveryTotal, amount);
        if (isToday) {
          addToBucket(deliveryToday, amount);
        }
        if (!trendByDate[dateKey]) {
          trendByDate[dateKey] = { pickup: 0, delivery: 0 };
        }
        trendByDate[dateKey].delivery += amount;
        ordersByRole.delivery.push({
          orderId: order.id,
          amount,
          createdAt: createdAt.toISOString(),
          status: order.status,
          role: "delivery",
        });
      }
    }

    const summaries: RoleEarningsSummary[] = [
      {
        role: "pickup",
        today: pickupToday,
        total: pickupTotal,
      },
      {
        role: "delivery",
        today: deliveryToday,
        total: deliveryTotal,
      },
    ];

    const trend: EarningsTrendPoint[] = Object.entries(trendByDate)
      .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
      .map(([date, value]) => ({
        date,
        pickupEarnings: Number(value.pickup.toFixed(2)),
        deliveryEarnings: Number(value.delivery.toFixed(2)),
        totalEarnings: Number((value.pickup + value.delivery).toFixed(2)),
      }));

    return NextResponse.json({
      summaries,
      trend,
      orders: ordersByRole,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to fetch earnings data" },
      { status: 500 }
    );
  }
}

// export async function POST(req: NextRequest) {
//   try {
//     const authHeader = req.headers.get("authorization");
//     if (!authHeader?.startsWith("Bearer ")) {
//       return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
//     }

//     const token = authHeader.split(" ")[1];
//     const decoded: any = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);

//     if (!decoded?.uuid) {
//       return NextResponse.json({ error: "Invalid token: uuid missing" }, { status: 400 });
//     }

//     if (decoded.role !== "delivery_partner" && decoded.role !== "admin") {
//       return NextResponse.json(
//         { error: "Forbidden: insufficient permissions" },
//         { status: 403 }
//       );
//     }

//     const body = await req.json();
//     const { orderId, role } = body as { orderId?: string; role?: RoleKey };

//     if (!orderId || (role !== "pickup" && role !== "delivery")) {
//       return NextResponse.json(
//         { error: "orderId and valid role are required." },
//         { status: 400 }
//       );
//     }

//     const partnerId = decoded.uuid as string;

//     const order = await prisma.orders.findUnique({
//       where: { id: orderId },
//     });

//     if (!order) {
//       return NextResponse.json(
//         { error: "Order not found" },
//         { status: 404 }
//       );
//     }

//     if (role === "pickup" && order.pickupPartnerID !== partnerId) {
//       return NextResponse.json(
//         { error: "You are not the pickup partner for this order" },
//         { status: 403 }
//       );
//     }

//     if (role === "delivery" && order.deliveryPartnerID !== partnerId) {
//       return NextResponse.json(
//         { error: "You are not the delivery partner for this order" },
//         { status: 403 }
//       );
//     }

//     if (order.payment_method !== "Cash") {
//       return NextResponse.json(
//         { error: "Only cash payments can be marked as received" },
//         { status: 400 }
//       );
//     }

//     const amount = order.amount ? Number(order.amount) : 0;

//     if (amount <= 0) {
//       return NextResponse.json(
//         { error: "Order amount must be greater than zero" },
//         { status: 400 }
//       );
//     }

//     const statusKey = role === "pickup" ? "pickupCashReceived" : "deliveryCashReceived";

//     const existing = await prisma.orderstatus.findFirst({
//       where: {
//         order_id: orderId,
//         status: statusKey,
//       },
//     });

//     if (existing) {
//       return NextResponse.json(
//         { error: "Amount already recorded for this order and role" },
//         { status: 400 }
//       );
//     }

//     const statusEntry = await prisma.orderstatus.create({
//       data: {
//         order_id: orderId,
//         status: statusKey,
//         description:
//           role === "pickup"
//             ? `Pickup partner received cash amount: ${amount}`
//             : `Delivery partner received cash amount: ${amount}`,
//       },
//     });

//     const updatedOrder = await prisma.orders.update({
//       where: { id: orderId },
//       data: {
//         cash_collected: true,
//       },
//     });

//     return NextResponse.json({
//       success: true,
//       amount,
//       role,
//       order: updatedOrder,
//       statusEntry,
//     });
//   } catch (err: any) {
//     return NextResponse.json(
//       { error: err.message || "Failed to record earnings transaction" },
//       { status: 500 }
//     );
//   }
// }

// ================================
// API
// /api/partner/earnings
// ================================

export async function POST(
  req: NextRequest
) {
  try {
    const authHeader =
      req.headers.get(
        "authorization"
      );

    if (
      !authHeader?.startsWith(
        "Bearer "
      )
    ) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const token =
      authHeader.split(" ")[1];

    const decoded: any =
      jwt.verify(
        token,
        process.env.NEXT_PUBLIC_JWT_SECRET!
      );

    if (!decoded?.uuid) {
      return NextResponse.json(
        {
          error:
            "Invalid token: uuid missing",
        },
        { status: 400 }
      );
    }

    if (
      decoded.role !==
        "delivery_partner" &&
      decoded.role !== "admin"
    ) {
      return NextResponse.json(
        {
          error:
            "Forbidden: insufficient permissions",
        },
        { status: 403 }
      );
    }

    const body =
      await req.json();

    const {
      orderId,
      role,
    } = body as {
      orderId?: string;
      role?: RoleKey;
    };

    if (
      !orderId ||
      (role !== "pickup" &&
        role !== "delivery")
    ) {
      return NextResponse.json(
        {
          error:
            "orderId and valid role are required.",
        },
        { status: 400 }
      );
    }

    const partnerId =
      decoded.uuid as string;

    const order =
      await prisma.orders.findUnique(
        {
          where: {
            id: orderId,
          },
        }
      );

    if (!order) {
      return NextResponse.json(
        {
          error: "Order not found",
        },
        { status: 404 }
      );
    }

    if (
      role === "pickup" &&
      order.pickupPartnerID !==
        partnerId
    ) {
      return NextResponse.json(
        {
          error:
            "You are not the pickup partner for this order",
        },
        { status: 403 }
      );
    }

    if (
      role === "delivery" &&
      order.deliveryPartnerID !==
        partnerId
    ) {
      return NextResponse.json(
        {
          error:
            "You are not the delivery partner for this order",
        },
        { status: 403 }
      );
    }

    if (
      order.payment_method !==
      "Cash"
    ) {
      return NextResponse.json(
        {
          error:
            "Only cash payments can be marked as received",
        },
        { status: 400 }
      );
    }

    if (
      order.cash_collected
    ) {
      return NextResponse.json(
        {
          error:
            "Cash already collected",
        },
        { status: 400 }
      );
    }

    const amount =
      order.amount
        ? Number(order.amount)
        : 0;

    if (amount <= 0) {
      return NextResponse.json(
        {
          error:
            "Order amount must be greater than zero",
        },
        { status: 400 }
      );
    }

    const statusKey =
      role === "pickup"
        ? "pickupCashReceived"
        : "deliveryCashReceived";

    const existing =
      await prisma.orderstatus.findFirst(
        {
          where: {
            order_id: orderId,
            status: statusKey,
          },
        }
      );

    if (existing) {
      return NextResponse.json(
        {
          error:
            "Amount already recorded for this order and role",
        },
        { status: 400 }
      );
    }

    const statusEntry =
      await prisma.orderstatus.create(
        {
          data: {
            order_id: orderId,

            status: statusKey,

            description:
              role === "pickup"
                ? `Pickup partner received cash amount: ${amount}`
                : `Delivery partner received cash amount: ${amount}`,
          },
        }
      );

    // ====================================
    // IMPORTANT COP / COD LOGIC
    // ====================================

    let updatedPaymentType =
      order.cash_payment_type;

    // COD + PICKUP RECEIVED
    // → SWITCH TO COP
    if (
      role === "pickup" &&
      order.cash_payment_type ===
        "COD"
    ) {
      updatedPaymentType = "COP";
    }

    const updatedOrder =
      await prisma.orders.update({
        where: {
          id: orderId,
        },

        data: {
          cash_collected: true,

          cash_payment_type:
            updatedPaymentType,
        },
      });

    return NextResponse.json({
      success: true,

      amount,

      role,

      order: updatedOrder,

      statusEntry,
    });
  } catch (err: any) {
    return NextResponse.json(
      {
        error:
          err.message ||
          "Failed to record earnings transaction",
      },
      { status: 500 }
    );
  }
}


