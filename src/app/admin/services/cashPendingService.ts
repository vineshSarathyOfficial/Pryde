export interface AdminCashPendingOrder {
  transactionId: string;
  orderId: string;
  amount: number;
  status: string;
  createdAt: string | null;
}

export interface AdminCashPendingDriver {
  driverId: string;
  driverName: string | null;
  totalPending: number;
  orders: AdminCashPendingOrder[];
}

export interface AdminCashPendingResponse {
  drivers: AdminCashPendingDriver[];
}

export async function fetchAdminCashPending() {
  if (typeof window === "undefined") {
    return { success: false, error: { message: "Unauthorized" } };
  }
  const token = window.localStorage.getItem("token");
  if (!token) {
    return { success: false, error: { message: "Unauthorized" } };
  }

  const response = await fetch("/api/earnings/admin/cash-pending", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = (await response.json().catch(() => null)) as
    | AdminCashPendingResponse
    | any;

  if (!response.ok) {
    return {
      success: false,
      error: { message: data?.error || "Failed to fetch pending driver cash" },
    };
  }

  return { success: true, data: data as AdminCashPendingResponse };
}

export async function transferCashTransaction(transactionId: string) {
  if (typeof window === "undefined") {
    return { success: false, error: { message: "Unauthorized" } };
  }
  const token = window.localStorage.getItem("token");
  if (!token) {
    return { success: false, error: { message: "Unauthorized" } };
  }

  const response = await fetch(
    `/api/cash-transactions/${transactionId}/transfer`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    return {
      success: false,
      error: { message: data?.error || "Failed to transfer cash" },
    };
  }

  return { success: true, transaction: data.transaction };
}
