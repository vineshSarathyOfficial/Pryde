import { orders } from "../../../prisma/src/app/generated/prisma";

export interface EarningsBucket {
  orderCount: number;
  deliveryFees: number;
  commission: number;
  tips: number;
}

export interface TrendPoint {
  date: string;
  pickupEarnings: number;
  deliveryEarnings: number;
  totalEarnings: number;
}

const COMMISSION_RATE = 0.8;
const PICKUP_SHARE = 0.4;
const DELIVERY_SHARE = 0.6;

export function createEmptyBucket(): EarningsBucket {
  return {
    orderCount: 0,
    deliveryFees: 0,
    commission: 0,
    tips: 0,
  };
}

export function addToBucket(
  bucket: EarningsBucket,
  fee: number,
  commission: number,
  tips: number,
) {
  bucket.orderCount += 1;
  bucket.deliveryFees += fee;
  bucket.commission += commission;
  bucket.tips += tips;
}

export function formatDateKey(date: Date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function computeEarningsForOrders(
  partnerId: string,
  ordersList: orders[],
  todayStart: Date,
  todayEnd: Date,
) {
  const pickupToday = createEmptyBucket();
  const pickupTotal = createEmptyBucket();
  const deliveryToday = createEmptyBucket();
  const deliveryTotal = createEmptyBucket();
  const trendByDate: Record<string, { pickup: number; delivery: number }> = {};

  for (const order of ordersList) {
    if (!order.created_at) {
      continue;
    }

    const createdAt = new Date(order.created_at);
    const dateKey = formatDateKey(createdAt);

    const amount = order.amount ? Number(order.amount) : 0;
    const base = amount > 0 ? amount : 0;

    const pickupFee = base * PICKUP_SHARE;
    const deliveryFee = base * DELIVERY_SHARE;

    const pickupCommission = pickupFee * COMMISSION_RATE;
    const deliveryCommission = deliveryFee * COMMISSION_RATE;

    const pickupTips = 0;
    const deliveryTips = 0;

    const isToday =
      createdAt.getTime() >= todayStart.getTime() &&
      createdAt.getTime() <= todayEnd.getTime();

    if (order.pickupPartnerID === partnerId) {
      addToBucket(pickupTotal, pickupFee, pickupCommission, pickupTips);
      if (isToday) {
        addToBucket(pickupToday, pickupFee, pickupCommission, pickupTips);
      }

      if (!trendByDate[dateKey]) {
        trendByDate[dateKey] = { pickup: 0, delivery: 0 };
      }
      trendByDate[dateKey].pickup += pickupCommission;
    }

    if (order.deliveryPartnerID === partnerId) {
      addToBucket(deliveryTotal, deliveryFee, deliveryCommission, deliveryTips);
      if (isToday) {
        addToBucket(
          deliveryToday,
          deliveryFee,
          deliveryCommission,
          deliveryTips,
        );
      }

      if (!trendByDate[dateKey]) {
        trendByDate[dateKey] = { pickup: 0, delivery: 0 };
      }
      trendByDate[dateKey].delivery += deliveryCommission;
    }
  }

  const trend: TrendPoint[] = Object.entries(trendByDate)
    .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
    .map(([date, value]) => ({
      date,
      pickupEarnings: Number(value.pickup.toFixed(2)),
      deliveryEarnings: Number(value.delivery.toFixed(2)),
      totalEarnings: Number((value.pickup + value.delivery).toFixed(2)),
    }));

  return {
    pickupToday,
    pickupTotal,
    deliveryToday,
    deliveryTotal,
    trend,
  };
}
