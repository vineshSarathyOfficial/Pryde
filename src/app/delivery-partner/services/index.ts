export interface EarningsBucket {
  orderCount: number;
  deliveryFees: number;
  commission: number;
  tips: number;
}

export interface RoleEarningsSummary {
  role: "pickup" | "delivery";
  today: EarningsBucket;
  total: EarningsBucket;
}

export interface EarningsTrendPoint {
  date: string;
  pickupEarnings: number;
  deliveryEarnings: number;
  totalEarnings: number;
}

export interface PartnerEarningsResponse {
  summaries: RoleEarningsSummary[];
  trend: EarningsTrendPoint[];
  orders: {
    pickup: {
      orderId: string;
      amount: number;
      createdAt: string;
      status: string;
      role: "pickup";
    }[];
    delivery: {
      orderId: string;
      amount: number;
      createdAt: string;
      status: string;
      role: "delivery";
    }[];
  };
}

export interface DriverCashTransaction {
  id: string;
  orderId: string;
  amount: number;
  status: string;
  paymentTime: string | null;
  createdAt: string | null;
  order: {
    id: string;
    receiver_name: string;
    receiver_address: string;
    delivery_location: string;
    created_at: string | null;
    cash_payment_type: string | null;
  } | null;
}

export interface DriverCashEarningsResponse {
  driverId: string;
  type: string;
  total: number;
  transactions: DriverCashTransaction[];
}

export async function getOrderListbyPartnerId(partnerId: string) {
  const response = await fetch("/api/partner/orders", {
    method: "POST",
    body: JSON.stringify({ partnerId }),
  });
  return response.json();
}

export async function updateOrderStatus(order: any) {
  const response = await fetch("/api/partner/orders", {
    method: "PUT",
    body: JSON.stringify(order),
  });
  return response.json();
}

export async function startPickup(orderId: string, partnerId: string) {
  const response = await fetch("/api/partner/start-pickup", {
    method: "POST",
    body: JSON.stringify({ orderId, partnerId }),
  });
  return response.json();
}

export async function completePickup(orderId: string, partnerId: string) {
  const response = await fetch("/api/partner/complete-pickup", {
    method: "POST",
    body: JSON.stringify({ orderId, partnerId }),
  });
  return response.json();
}

export async function handoff(orderId: string, partnerId: string) {
  const response = await fetch("/api/partner/handoff", {
    method: "POST",
    body: JSON.stringify({ orderId, partnerId }),
  });
  return response.json();
}

export async function startDelivery(orderId: string, partnerId: string) {
  const response = await fetch("/api/partner/start-delivery", {
    method: "POST",
    body: JSON.stringify({ orderId, partnerId }),
  });
  return response.json();
}

export async function completeDelivery(orderId: string, partnerId: string) {
  const response = await fetch("/api/partner/complete-delivery", {
    method: "POST",
    body: JSON.stringify({ orderId, partnerId }),
  });
  return response.json();
}

export async function cancelOrder(orderId: string, reason: string) {
  const response = await fetch("/api/partner/orders", {
    method: "DELETE",
    body: JSON.stringify({ orderId, reason }),
  });
  return response.json();
}

export async function getPartnerEarnings(
  from?: string,
  to?: string,
): Promise<PartnerEarningsResponse> {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const searchParams = new URLSearchParams();
  if (from) {
    searchParams.set("from", from);
  }
  if (to) {
    searchParams.set("to", to);
  }

  const queryString = searchParams.toString();

  const response = await fetch(
    `/api/partner/earnings${queryString ? `?${queryString}` : ""}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    },
  );

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const message = errorBody?.error || "Failed to fetch earnings data";
    throw new Error(message);
  }

  return response.json();
}

export async function getDriverPendingCash(
  driverId: string,
  date?: string,
): Promise<DriverCashEarningsResponse> {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  if (!token) {
    throw new Error("Not authenticated");
  }

  const searchParams = new URLSearchParams();
  searchParams.set("type", "pending");
  if (date) {
    searchParams.set("date", date);
  }

  const response = await fetch(
    `/api/earnings/drivers/${driverId}?${searchParams.toString()}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    },
  );

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const message = errorBody?.error || "Failed to fetch pending cash";
    throw new Error(message);
  }

  return response.json();
}

export async function recordPartnerEarning(
  orderId: string,
  role: "pickup" | "delivery",
) {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  if (!token) {
    throw new Error("Not authenticated");
  }

  const response = await fetch("/api/partner/earnings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ orderId, role }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message = data?.error || "Failed to record earnings transaction";
    throw new Error(message);
  }

  return data;
}
