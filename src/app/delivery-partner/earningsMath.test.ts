import { orders } from "../../../prisma/src/app/generated/prisma";
import type { Decimal } from "../../../prisma/src/app/generated/prisma/runtime/client";
import {
  computeEarningsForOrders,
  createEmptyBucket,
  addToBucket,
  formatDateKey,
} from "./earningsMath";

function createOrder(partial: Partial<orders>): orders {
  const base: any = {
    id: "order-1",
    created_at: new Date(),
    pickup_location: "",
    delivery_location: "",
    sender_name: "",
    sender_phone: "",
    sender_email: null,
    sender_address: "",
    receiver_name: "",
    receiver_phone: "",
    receiver_email: null,
    package_type: "",
    package_weight_category: "",
    package_weight: 0 as unknown as Decimal,
    package_dimension_lwh: null,
    package_dimension_ft: null,
    package_measure_unit: "",
    package_contains: null,
    package_value: 0 as unknown as Decimal,
    schedule_pickup_date: new Date(),
    schedule_pickup_option: "",
    delivery_option: "",
    payment_method: "",
    transaction_id: "",
    status: "delivered",
    receiver_address: "",
    user_id: "user-1",
    deliveryPartner: null,
    deliveryPartnerID: null,
    amount: 0 as unknown as Decimal,
    cash_payment_type: null,
    otp: null,
    pickup_pincode: null,
    delivery_pincode: null,
    pickupZoneId: null,
    deliveryZoneId: null,
    pickupPartner: null,
    cash_collected: null,
    pickupPartnerID: null,
    need_cover: null,
  };

  return { ...base, ...partial } as orders;
}

function assertApproximatelyEqual(
  actual: number,
  expected: number,
  tolerance = 0.0001,
) {
  if (Math.abs(actual - expected) > tolerance) {
    throw new Error(`Expected ${expected}, received ${actual}`);
  }
}

function runUnitTests() {
  const bucket = createEmptyBucket();
  addToBucket(bucket, 100, 80, 10);

  if (bucket.orderCount !== 1) {
    throw new Error("Bucket orderCount should be 1");
  }
  assertApproximatelyEqual(bucket.deliveryFees, 100);
  assertApproximatelyEqual(bucket.commission, 80);
  assertApproximatelyEqual(bucket.tips, 10);

  const date = new Date("2025-01-02T10:30:00Z");
  const key = formatDateKey(date);
  if (key !== "2025-01-02") {
    throw new Error(`Expected date key 2025-01-02, received ${key}`);
  }
}

function runIntegrationTests() {
  const partnerId = "partner-1";
  const todayStart = new Date();
  todayStart.setHours(0, 0, 0, 0);
  const todayEnd = new Date(todayStart);
  todayEnd.setHours(23, 59, 59, 999);

  const ordersList: orders[] = [
    createOrder({
      id: "o1",
      created_at: new Date(todayStart),
      pickupPartnerID: partnerId,
      deliveryPartnerID: null,
      amount: 100 as unknown as Decimal,
    }),
    createOrder({
      id: "o2",
      created_at: new Date(todayStart),
      pickupPartnerID: null,
      deliveryPartnerID: partnerId,
      amount: 200 as unknown as Decimal,
    }),
  ];

  const result = computeEarningsForOrders(
    partnerId,
    ordersList,
    todayStart,
    todayEnd,
  );

  if (
    result.pickupToday.orderCount !== 1 ||
    result.deliveryToday.orderCount !== 1
  ) {
    throw new Error(
      "Today order counts for pickup and delivery should both be 1",
    );
  }

  const pickupBase = 100 * 0.4;
  const deliveryBase = 200 * 0.6;
  const pickupCommission = pickupBase * 0.8;
  const deliveryCommission = deliveryBase * 0.8;

  assertApproximatelyEqual(result.pickupTotal.deliveryFees, pickupBase);
  assertApproximatelyEqual(result.deliveryTotal.deliveryFees, deliveryBase);
  assertApproximatelyEqual(result.pickupTotal.commission, pickupCommission);
  assertApproximatelyEqual(result.deliveryTotal.commission, deliveryCommission);

  if (result.trend.length === 0) {
    throw new Error("Trend points should not be empty");
  }
}

function main() {
  runUnitTests();
  runIntegrationTests();
  console.log("Earnings math tests passed.");
}

main();
