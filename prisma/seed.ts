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
      "600001", "600002", "600019", "600023", "600030", "600037", "600038", 
      "600039", "600040", "600049", "600050", "600041", "600053", "600076"
    ],
    zone2: [
      "600003", "600004", "600016", "600026", "600042", "600051", "600054", 
      "600056", "600069", "600074", "600075", "600078", "600082", "600083", 
      "600087", "600089", "600092", "600093", "600107", "600116", "600122"
    ],
    zone3: [
      "600005", "600007", "600017", "600018", "600020", "600022", "600024", 
      "600025", "600028", "600031", "600057", "600058", "600084", "600091"
    ],
    zone4: [
      "600006", "600010", "600043", "600044", "600045", "600046", "600047", 
      "600059", "600060", "600061", "600062", "600064", "600070", "600073", 
      "600096", "600099", "600117", "600126", "600129"
    ],
    zone5: [
      "600008", "600011", "600068", "600066", "600097", "600101", "600119", 
      "600130", "600131"
    ],
    zone6: [
      "600009", "600012", "600071", "600081", "600095", "600100", "600102", "600125"
    ],
    zone7: [
      "600013", "600014", "600032", "600033", "600034", "600035", "600036", 
      "600077", "600085", "600086", "600088", "600090", "600094", "600103", 
      "600104", "600106", "600110", "600115", "600118", "600128", "600133"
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
