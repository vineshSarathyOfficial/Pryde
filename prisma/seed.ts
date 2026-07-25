import prisma from "../lib/prisma";

async function main() {
  console.log("🌱 Seeding data...");

  await prisma.$executeRawUnsafe(`
    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'CashTransactionStatus') THEN
        CREATE TYPE "CashTransactionStatus" AS ENUM ('held_by_driver', 'transferred_to_admin', 'cancelled', 'refunded');
      END IF;
    END
    $$;
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "CashTransaction" (
      "id" UUID NOT NULL DEFAULT uuid_generate_v4(),
      "orderId" TEXT NOT NULL,
      "driverId" UUID NOT NULL,
      "amount" DECIMAL NOT NULL,
      "status" "CashTransactionStatus" NOT NULL,
      "paymentTime" TIMESTAMPTZ(6),
      "transferTime" TIMESTAMPTZ(6),
      "created_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
      "updated_at" TIMESTAMPTZ(6) DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "CashTransaction_pkey" PRIMARY KEY ("id")
    );

    CREATE INDEX IF NOT EXISTS "CashTransaction_orderId_idx" ON "CashTransaction"("orderId");
    CREATE INDEX IF NOT EXISTS "CashTransaction_driverId_idx" ON "CashTransaction"("driverId");
    CREATE INDEX IF NOT EXISTS "CashTransaction_status_idx" ON "CashTransaction"("status");
    CREATE INDEX IF NOT EXISTS "CashTransaction_created_at_idx" ON "CashTransaction"("created_at");
  `);

//   await prisma.$executeRawUnsafe(`
//     ALTER TABLE "orders"
//     ADD COLUMN IF NOT EXISTS "cash_collected" BOOLEAN,
//     ADD COLUMN IF NOT EXISTS "pickupPartnerID" UUID,
//     ADD COLUMN IF NOT EXISTS "need_cover" BOOLEAN
//   `);

//   const zonesData = [
//     { name: "zone1", partner: "amz" },
//     { name: "zone2", partner: "amz" },
//     { name: "zone3", partner: "amz" },
//     { name: "zone4", partner: "ups" },
//     { name: "zone5", partner: "ups" },
//     { name: "zone6", partner: "dhl" },
//     { name: "zone7", partner: "dhl" },
//   ];

//   const zones: Record<string, any> = {};
//   for (const z of zonesData) {
//     const rec = await prisma.zone.upsert({
//       where: { name: z.name },
//       update: {},
//       create: z,
//     });
//     zones[z.name] = rec;
//   }

//   const zonePincodes: Record<string, string[]> = {
//   "zone1": ["600019", "600051", "600057", "600060", "600068", "600081", "600103"],
//   "zone2": [
//     "600001", "600003", "600007", "600010", "600011", "600012", "600013",
//     "600021", "600023", "600030", "600037", "600038", "600039", "600040",
//     "600049", "600050", "600076", "600082", "600084", "600099", "600101",
//     "600102", "600104", "600110", "600118"
//   ],
//   "zone3": [
//     "600053", "600054", "600058", "600062",
//     "600066", "600071", "600077", "600095"
//   ],
//   "zone4": [
//     "600016", "600026", "600056", "600069", "600074", "600075",
//     "600078", "600083", "600087", "600089", "600092", "600093",
//     "600107", "600116", "600122", "600125", "600128"
//   ],
//   "zone5": [
//     "600002", "600004", "600005", "600006", "600008", "600009",
//     "600014", "600015", "600017", "600018", "600020", "600022",
//     "600024", "600025", "600028", "600031", "600032", "600033",
//     "600034", "600035", "600036", "600085", "600086", "600088",
//     "600090", "600094", "600106", "600133"
//   ],
//   "zone6": [
//     "600041", "600042", "600091", "600096", "600097",
//     "600100", "600115", "600119", "600130", "600131"
//   ],
//   "zone7": [
//     "600043", "600044", "600045", "600046", "600047",
//     "600059", "600061", "600064", "600070", "600073",
//     "600117", "600126", "600129"
//   ]
// };

//   for (const zoneName in zonePincodes) {
//     const zone = zones[zoneName];
//     for (const code of zonePincodes[zoneName]) {
//       await prisma.pincode.upsert({
//         where: { code },
//         update: { zoneId: zone.id },
//         create: { code, zoneId: zone.id },
//       });
//     }
//   }

  // await prisma.profiles.upsert({
  //   where: { phone: "9000000001" },
  //   update: {
  //     full_name: "amz",
  //     role: "delivery_partner",
  //     password: "amz1234",
  //   },
  //   create: {
  //     full_name: "amz",
  //     phone: "9000000001",
  //     role: "delivery_partner",
  //     password: "amz1234",
  //   },
  // });

  // await prisma.profiles.upsert({
  //   where: { phone: "9000000002" },
  //   update: {
  //     full_name: "ups",
  //     role: "delivery_partner",
  //     password: "ups1234",
  //   },
  //   create: {
  //     full_name: "ups",
  //     phone: "9000000002",
  //     role: "delivery_partner",
  //     password: "ups1234",
  //   },
  // });
  // 
  // await prisma.profiles.upsert({
  //   where: { phone: "9000000004" },
  //   update: {
  //     full_name: "dhl",
  //     role: "delivery_partner",
  //     password: "dhl1234",
  //   },
  //   create: {
  //     full_name: "dhl",
  //     phone: "9000000004",
  //     role: "delivery_partner",
  //     password: "dhl1234",
  //   },
  // });

  // const dummyUser = await prisma.profiles.upsert({
  //   where: { phone: "9000000003" },
  //   update: {
  //     full_name: "Dummy User",
  //     role: "user",
  //     password: "dummy1234",
  //   },
  //   create: {
  //     full_name: "Dummy User",
  //     phone: "9000000003",
  //     role: "user",
  //     password: "dummy1234",
  //   },
  // });

  // const pickupZone = zones["zone1"];
  // const deliveryZone = zones["zone5"];
  // const amzProfile = await prisma.profiles.findFirst({ where: { full_name: "amz" } });
  // const upsProfile = await prisma.profiles.findFirst({ where: { full_name: "ups" } });

  // if (pickupZone && deliveryZone && amzProfile && upsProfile) {
  //   await prisma.$executeRawUnsafe(
  //     `
  //       INSERT INTO "orders" (
  //         "id",
  //         "pickup_location",
  //         "delivery_location",
  //         "sender_name",
  //         "sender_phone",
  //         "sender_address",
  //         "receiver_name",
  //         "receiver_phone",
  //         "receiver_address",
  //         "package_type",
  //         "package_weight_category",
  //         "package_weight",
  //         "package_measure_unit",
  //         "package_value",
  //         "schedule_pickup_date",
  //         "schedule_pickup_option",
  //         "delivery_option",
  //         "payment_method",
  //         "transaction_id",
  //         "status",
  //         "user_id",
  //         "deliveryPartner",
  //         "deliveryPartnerID",
  //         "amount",
  //         "cash_payment_type",
  //         "pickup_pincode",
  //         "delivery_pincode",
  //         "pickupZoneId",
  //         "deliveryZoneId",
  //         "pickupPartner"
  //       )
  //       VALUES (
  //         $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
  //         $11,$12,$13,$14,$15,$16,$17,$18,$19,$20,
  //         $21,$22,$23,$24,$25,$26,$27,$28,$29,$30
  //       )
  //       ON CONFLICT ("id") DO NOTHING
  //     `,
  //     "DUMMY-ORDER-1",
  //     "Dummy Pickup Location Link",
  //     "Dummy Delivery Location Link",
  //     "Dummy Sender",
  //     "9000000003",
  //     "123 Dummy Street, Chennai 600019",
  //     "Dummy Receiver",
  //     "9000000004",
  //     "456 Dummy Avenue, Chennai 600002",
  //     "box",
  //     "light",
  //     1,
  //     "kg",
  //     100,
  //     new Date(),
  //     "Immediate",
  //     "Express",
  //     "Cash",
  //     "DUMMY-ORDER-1_Cash",
  //     "yetToPickUp",
  //     dummyUser.id,
  //     "ups",
  //     upsProfile.id,
  //     150,
  //     "COD",
  //     "600019",
  //     "600002",
  //     pickupZone.id,
  //     deliveryZone.id,
  //     "amz"
  //   );
  // }

  console.log("✨ Seed completed.");
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
