export interface AdminCashReconciliationPendingRow {
  transactionId: string;
  orderId: string;
  amount: number;
  paymentTime: string | null;
  collector: { id: string; name: string };
  order: {
    id: string;
    cash_payment_type: string | null;
    receiver_address: string;
    created_at: string | null;
  } | null;
}

export interface AdminCashReconciliationResponse {
  range: { from: string; to: string };
  filter: { driverId: string | null };
  summary: { totalCollected: number; pendingTotal: number };
  pending: {
    totalCount: number;
    page: number;
    pageSize: number;
    rows: AdminCashReconciliationPendingRow[];
  };
}

export async function fetchAdminCashReconciliation(params: {
  from: string;
  to: string;
  driverId?: string;
  page?: number;
  pageSize?: number;
}) {
  if (typeof window === "undefined") {
    return { success: false, error: { message: "Unauthorized" } };
  }
  const token = window.localStorage.getItem("token");
  if (!token) {
    return { success: false, error: { message: "Unauthorized" } };
  }

  const searchParams = new URLSearchParams();
  searchParams.set("from", params.from);
  searchParams.set("to", params.to);
  if (params.driverId) searchParams.set("driverId", params.driverId);
  if (params.page) searchParams.set("page", String(params.page));
  if (params.pageSize) searchParams.set("pageSize", String(params.pageSize));

  const response = await fetch(
    `/api/admin/cash-reconciliation?${searchParams.toString()}`,
    {
      method: "GET",
      headers: { Authorization: `Bearer ${token}` },
    },
  );

  const data = (await response.json().catch(() => null)) as
    | AdminCashReconciliationResponse
    | any;
  if (!response.ok) {
    return {
      success: false,
      error: { message: data?.error || "Failed to fetch cash reconciliation" },
    };
  }

  return { success: true, data: data as AdminCashReconciliationResponse };
}
