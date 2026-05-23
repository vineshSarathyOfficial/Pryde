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

export async function fetchAdminEarnings(params: {
  partnerId: string;
  from: string;
  to: string;
}) {
  const token = getToken();
  if (!token) {
    return { success: false, error: { message: "Unauthorized" } };
  }

  const searchParams = new URLSearchParams();
  searchParams.set("partnerId", params.partnerId);
  searchParams.set("from", params.from);
  searchParams.set("to", params.to);

  const response = await fetch(
    `/api/admin/earnings?${searchParams.toString()}`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    },
  );

  const data = (await response.json().catch(() => null)) as
    | AdminEarningsResponse
    | any;

  if (!response.ok) {
    return {
      success: false,
      error: { message: data?.error || "Failed to fetch earnings" },
    };
  }

  return { success: true, data: data as AdminEarningsResponse };
}
