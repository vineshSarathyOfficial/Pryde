export interface AdminCashReceivedEntry {
  transactionId: string;
  orderId: string;
  driverId: string;
  driverName: string | null;
  amount: number;
  transferTime: string | null;
  order: {
    id: string;
    receiver_name: string;
    receiver_address: string;
    delivery_location: string;
    created_at: string | null;
  } | null;
}

export interface AdminCashReceivedResponse {
  cashReceived: AdminCashReceivedEntry[];
}

export async function fetchAdminCashReceived(date?: string) {
  if (typeof window === "undefined") {
    return { success: false, error: { message: "Unauthorized" } };
  }
  const token = window.localStorage.getItem("token");
  if (!token) {
    return { success: false, error: { message: "Unauthorized" } };
  }

  const searchParams = new URLSearchParams();
  if (date) {
    searchParams.set("date", date);
  }

  const response = await fetch(
    `/api/admin/cash-received${searchParams.toString() ? `?${searchParams.toString()}` : ""}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = (await response.json().catch(() => null)) as
    | AdminCashReceivedResponse
    | any;

  if (!response.ok) {
    return {
      success: false,
      error: { message: data?.error || "Failed to fetch cash received" },
    };
  }

  return { success: true, data: data as AdminCashReceivedResponse };
}
