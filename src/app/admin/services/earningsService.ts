export interface AdminHandover {
  id: string;
  partnerId: string;
  amount: number;
  forDate: string;
  createdAt: string | null;
}

export interface AdminHandoverResponse {
  handovers: AdminHandover[];
}

export interface AdminEarningsSummary {
  totalCollected: number;
  pickupCollected: number;
  deliveryCollected: number;
}

export interface AdminEarningsResponse {
  summary: AdminEarningsSummary;
}

function getToken() {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem("token");
}

export async function fetchAdminHandovers(params: { from?: string; to?: string; partnerId?: string }) {
  const token = getToken();
  if (!token) {
    return { success: false, error: { message: "Unauthorized" } };
  }

  const searchParams = new URLSearchParams();
  if (params.from) searchParams.set("from", params.from);
  if (params.to) searchParams.set("to", params.to);
  if (params.partnerId) searchParams.set("partnerId", params.partnerId);

  const response = await fetch(`/api/admin/handovers${searchParams.toString() ? `?${searchParams.toString()}` : ""}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = (await response.json().catch(() => null)) as AdminHandoverResponse | any;

  if (!response.ok) {
    return { success: false, error: { message: data?.error || "Failed to fetch handovers" } };
  }

  return { success: true, data: data as AdminHandoverResponse };
}

export async function createAdminHandover(payload: { partnerId: string; amount: number; forDate: string }) {
  const token = getToken();
  if (!token) {
    return { success: false, error: { message: "Unauthorized" } };
  }

  const response = await fetch("/api/admin/handovers", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    return { success: false, error: { message: data?.error || "Failed to record handover" } };
  }

  return { success: true, data };
}

export async function fetchAdminEarnings(params: { partnerId: string; from: string; to: string }) {
  const token = getToken();
  if (!token) {
    return { success: false, error: { message: "Unauthorized" } };
  }

  const searchParams = new URLSearchParams();
  searchParams.set("partnerId", params.partnerId);
  searchParams.set("from", params.from);
  searchParams.set("to", params.to);

  const response = await fetch(`/api/admin/earnings?${searchParams.toString()}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = (await response.json().catch(() => null)) as AdminEarningsResponse | any;

  if (!response.ok) {
    return { success: false, error: { message: data?.error || "Failed to fetch earnings" } };
  }

  return { success: true, data: data as AdminEarningsResponse };
}

