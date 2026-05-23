import type { order } from "./page";

const createMockOrder = (overrides: Partial<order>): order => ({
  id: overrides.id || `mock-${Math.random().toString(36).slice(2, 10)}`,
  sender_name: overrides.sender_name || "Mock Sender",
  sender_address: overrides.sender_address || "Mock Sender Address",
  receiver_address: overrides.receiver_address || "Mock Receiver Address",
  sender_phone: overrides.sender_phone || "9000000000",
  receiver_phone: overrides.receiver_phone || "9000000001",
  payment: overrides.payment || "Paid",
  paymentColor: overrides.paymentColor || "green",
  receiver_name: overrides.receiver_name || "Mock Receiver",
  package_value: overrides.package_value ?? 100,
  package_weight_category: overrides.package_weight_category || "Light",
  package_contains: overrides.package_contains || "Documents",
  package_type: overrides.package_type || "Envelope",
  schedule_pickup_date:
    overrides.schedule_pickup_date || new Date().toISOString(),
  amount: overrides.amount ?? 100,
  payment_method: overrides.payment_method || "online",
  cash_collected: overrides.cash_collected ?? false,
  pickupPartnerID: overrides.pickupPartnerID || "mock-partner",
  delivery_location:
    overrides.delivery_location ||
    "https://www.google.com/maps?q=13.0827,80.2707",
  deliveryPartnerID: overrides.deliveryPartnerID || "mock-partner",
  pickupZoneId: overrides.pickupZoneId,
  deliveryZoneId: overrides.deliveryZoneId,
  pickup_location:
    overrides.pickup_location ||
    "https://www.google.com/maps?q=13.0674,80.2376",
  status: overrides.status || "yetToPickUp",
  need_cover: overrides.need_cover,
  cash_payment_type: overrides.cash_payment_type,
  cover_options: overrides.cover_options,
});

export const getMockPickupOrders = (): order[] => [
  createMockOrder({
    id: "mock-pickup-zone-1-a",
    sender_name: "Anita",
    sender_address: "12, Anna Salai, Thousand Lights, Chennai",
    receiver_name: "Ravi",
    receiver_address: "88, OMR, Perungudi, Chennai",
    pickupZoneId: "1",
    deliveryZoneId: "4",
    pickup_location: "https://www.google.com/maps?q=13.0604,80.2496",
    delivery_location: "https://www.google.com/maps?q=12.9698,80.2445",
  }),
  createMockOrder({
    id: "mock-pickup-zone-1-b",
    sender_name: "Kiran",
    sender_address: "5, Besant Ave Road, Adyar, Chennai",
    receiver_name: "Latha",
    receiver_address: "22, Arcot Road, Kodambakkam, Chennai",
    pickupZoneId: "1",
    deliveryZoneId: "3",
    pickup_location: "https://www.google.com/maps?q=13.0012,80.2565",
    delivery_location: "https://www.google.com/maps?q=13.0524,80.2240",
  }),
  createMockOrder({
    id: "mock-pickup-zone-3-a",
    sender_name: "Meera",
    sender_address: "41, NSC Bose Road, Parrys, Chennai",
    receiver_name: "Naveen",
    receiver_address: "17, Paper Mills Road, Perambur, Chennai",
    pickupZoneId: "3",
    deliveryZoneId: "2",
    pickup_location: "https://www.google.com/maps?q=13.0903,80.2870",
    delivery_location: "https://www.google.com/maps?q=13.1156,80.2448",
  }),
];

export const getMockDeliveryOrders = (): order[] => [
  createMockOrder({
    id: "mock-delivery-zone-2-a",
    sender_name: "Raj",
    sender_address: "9, GST Road, Chromepet, Chennai",
    receiver_name: "Ishita",
    receiver_address: "4, Velachery Main Road, Velachery, Chennai",
    pickupZoneId: "1",
    deliveryZoneId: "2",
    status: "outForDelivery",
    pickup_location: "https://www.google.com/maps?q=12.9521,80.1410",
    delivery_location: "https://www.google.com/maps?q=12.9815,80.2209",
  }),
  createMockOrder({
    id: "mock-delivery-zone-4-a",
    sender_name: "Siva",
    sender_address: "3, TTK Road, Alwarpet, Chennai",
    receiver_name: "Farah",
    receiver_address: "28, East Coast Road, Neelankarai, Chennai",
    pickupZoneId: "2",
    deliveryZoneId: "4",
    status: "outForDelivery",
    pickup_location: "https://www.google.com/maps?q=13.0395,80.2578",
    delivery_location: "https://www.google.com/maps?q=12.9493,80.2540",
  }),
];
