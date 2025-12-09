import prisma from "../lib/prisma";

async function main() {
  console.log("🌱 Seeding data...");

  const zonesData = [
    { name: "zone1", partner: "amz" },
    { name: "zone2", partner: "amz" },
    { name: "zone3", partner: "amz" },
    { name: "zone4", partner: "amz" },
    { name: "zone5", partner: "ups" },
    { name: "zone6", partner: "ups" },
    { name: "zone7", partner: "ups" },
  ];

  const zones: Record<string, any> = {};
  for (const z of zonesData) {
    const rec = await prisma.zone.upsert({
      where: { name: z.name },
      update: {},
      create: z,
    });
    zones[z.name] = rec;
  }

  const zonePincodes: Record<string, string[]> = {
    zone1: [
      "600019","600051","600057","600060","600068","600081","600103",
      "600076","600082","600084","600099","600101","600102","600104","600110","600118"
    ],
    zone2: [
      "600001","600003","600007","600010","600011","600012","600013","600021",
      "600023","600030","600037","600038","600039","600040","600049","600050",
      "600128","600032","600033","600034","600035","600036","600085","600086",
      "600088","600090","600094","600106","600133"
    ],
    zone3: [
      "600016","600026","600056","600069","600074","600075","600078","600083",
      "600087","600089","600092","600093","600107","600116","600122"
    ],
    zone4: [
      "600002","600004","600005","600006","600008","600009","600014","600015",
      "600017","600018","600020","600022","600024","600025","600028","600031"
    ],
    zone5: [
      "600043","600044","600045","600046","600047","600059","600061","600064",
      "600070","600073","600117","600126","600129"
    ],
    zone6: [
      "600041","600042","600091","600096","600097","600100","600115","600119",
      "600130","600131"
    ],
    zone7: [
      "600053","600054","600058","600062","600066","600071","600077","600095","600125"
    ],
  };

  for (const zoneName in zonePincodes) {
    const zone = zones[zoneName];
    for (const code of zonePincodes[zoneName]) {
      await prisma.pincode.upsert({
        where: { code },
        update: { zoneId: zone.id },
        create: { code, zoneId: zone.id },
      });
    }
  }

  console.log("✨ Seed completed.");
}

main()
  .catch((e) => console.error(e))
  .finally(() => prisma.$disconnect());
