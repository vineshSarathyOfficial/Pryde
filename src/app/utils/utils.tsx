export function generatePrydeID(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let suffix = '';
  for (let i = 0; i < 7; i++) {
    suffix += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `Pryde-${suffix}`;
}
const alloedPincodes = [
  "600001", "600003", "600002", "600004", "600005",
  "600006", "600007", "600008", "600009", "600010",
  "600011", "600012", "600013", "600014", "600015",
  "600016", "600017", "600018", "600019", "600020",
  "600021", "600022", "600023", "600024", "600025",
  "600026", "600027", "600028", "600029", "600030",
  "600031", "600032", "600033", "600034", "600035",
  "600036", "600038", "600039", "600040", "600041",
  "600042", "600043", "600044", "600045", "600046",
  "600047", "600048", "600049", "600050", "600051",
  "600053", "600058", "600059", "600060", "600061",
  "600064", "600070", "600074", "600075", "600076",
  "600078", "600079", "600080", "600081", "600082",
  "600083", "600084", "600085", "600086", "600087",
  "600088", "600089", "600090", "600091", "600092",
  "600093", "600094", "600096", "600098", "600099",
  "600101", "600102", "600104", "600105", "600106",
  "600107", "600108", "600110", "600111", "600112",
  "600113", "600114", "600116", "600117"
];

export function checkPincode(pincode: string | any) {
  return !alloedPincodes.includes(pincode);
}
const priceList = [
  { minWeight: 0, maxWeight: 0.5, price: 60 },
  { minWeight: 0.5, maxWeight: 2, price: 80 },
  { minWeight: 2, maxWeight: 3, price: 229 },
  { minWeight: 3, maxWeight: 4, price: 279 },
  { minWeight: 4, maxWeight: 5, price: 319 },
  { minWeight: 5, maxWeight: 6, price: 349 },
  { minWeight: 6, maxWeight: 7, price: 389 },
  { minWeight: 7, maxWeight: 8, price: 409 },
  { minWeight: 8, maxWeight: 9, price: 449 },
  { minWeight: 9, maxWeight: 10, price: 499 },
  { minWeight: 10, maxWeight: 11, price: 549 },
  { minWeight: 11, maxWeight: 12, price: 599 },
  { minWeight: 12, maxWeight: 13, price: 629 },
  { minWeight: 13, maxWeight: 14, price: 659 },
  { minWeight: 14, maxWeight: 15, price: 689 },
  { minWeight: 15, maxWeight: 16, price: 729 },
  { minWeight: 16, maxWeight: 17, price: 759 },
  { minWeight: 17, maxWeight: 18, price: 789 },
  { minWeight: 18, maxWeight: 19, price: 829 },
  { minWeight: 19, maxWeight: 20, price: 879 }
];

export function getPrice(weightKg: number): any {
  for (const item of priceList) {
    if (item.minWeight === 0) {
      if (weightKg >= item.minWeight && weightKg <= item.maxWeight) {
        return item.price;
      }
    } else {
      if (weightKg > item.minWeight && weightKg <= item.maxWeight) {
        return item.price;
      }
    }
  }
  return undefined; // not found
}

export function extractPostcodeFromString(address: string): string | null {
  if (!address) return null;

  // Common pattern: 5 or 6 consecutive digits (India = 6 digits)
  const match = address.match(/\b\d{6}\b/);

  return match ? match[0] : null;
}

export function getZone(pincode: string) {
  for (const [zone, list] of Object.entries(zones)) {
    if (list.includes(pincode)) {
      return zone;
    }
  }
  return null; // not found
}
