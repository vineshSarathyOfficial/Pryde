"use client";
import React, { useEffect, useState } from "react";
import {
  getPartnerEarnings,
  getDriverPendingCash,
  PartnerEarningsResponse,
  DriverCashTransaction,
} from "../services";
import { useProfileStore } from "../../store/useProfileStore";

interface EarningsState {
  loading: boolean;
  error: string | null;
  data: PartnerEarningsResponse | null;
}

interface CashToCollectState {
  loading: boolean;
  error: string | null;
  total: number;
  transactions: DriverCashTransaction[];
}

const DeliveryPartnerEarningsPage = () => {
  const [earningsState, setEarningsState] = useState<EarningsState>({
    loading: false,
    error: null,
    data: null,
  });
  const [earningsFrom, setEarningsFrom] = useState<string>("");
  const [earningsTo, setEarningsTo] = useState<string>("");
  const [activeRole, setActiveRole] = useState<"pickup" | "delivery" | null>(
    null,
  );
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [showAdvanceOptions, setShowAdvanceOptions] = useState(false); // New state for advance options
  const [cashToCollect, setCashToCollect] = useState<CashToCollectState>({
    loading: false,
    error: null,
    total: 0,
    transactions: [],
  });

  const profile = useProfileStore();

  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayString = `${year}-${month}-${day}`;
    setEarningsFrom(todayString);
    setEarningsTo(todayString);
    fetchEarnings(todayString, todayString);
    fetchCashToCollect(todayString);
  }, []);

  const fetchEarnings = async (from?: string, to?: string) => {
    if (!from || !to) {
      setEarningsState((previous) => ({
        ...previous,
        error: "Please select both start and end dates.",
      }));
      return;
    }

    try {
      setEarningsState((previous) => ({
        ...previous,
        loading: true,
        error: null,
        data: previous.data,
      }));

      const response = await getPartnerEarnings(from, to);

      setEarningsState({
        loading: false,
        error: null,
        data: response,
      });
    } catch (error: any) {
      setEarningsState({
        loading: false,
        error: error?.message || "Unable to load earnings data",
        data: null,
      });
    }
  };

  const fetchCashToCollect = async (date?: string) => {
    if (!profile.id) {
      return;
    }

    try {
      setCashToCollect((previous) => ({
        ...previous,
        loading: true,
        error: null,
      }));

      const response = await getDriverPendingCash(profile.id as string, date);

      setCashToCollect({
        loading: false,
        error: null,
        total: response.total,
        transactions: response.transactions,
      });
    } catch (error: any) {
      setCashToCollect({
        loading: false,
        error: error?.message || "Unable to load pending cash",
        total: 0,
        transactions: [],
      });
    }
  };

  const resetToToday = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayString = `${year}-${month}-${day}`;
    setEarningsFrom(todayString);
    setEarningsTo(todayString);
    fetchEarnings(todayString, todayString);
    fetchCashToCollect(todayString);
    setShowAdvanceOptions(false);
  };

  const summaries = earningsState.data?.summaries ?? [];
  const ordersByRole = earningsState.data?.orders ?? {
    pickup: [],
    delivery: [],
  };
  const pickupSummary = summaries.find((summary) => summary.role === "pickup");
  const deliverySummary = summaries.find(
    (summary) => summary.role === "delivery",
  );
  const todayPickupCommission = pickupSummary?.today.commission ?? 0;
  const todayDeliveryCommission = deliverySummary?.today.commission ?? 0;
  const todayPickupOrders = pickupSummary?.today.orderCount ?? 0;
  const todayDeliveryOrders = deliverySummary?.today.orderCount ?? 0;
  const todaysTotalEarnings = todayPickupCommission + todayDeliveryCommission;

  const selectedRangePickupEarnings = pickupSummary?.total.commission ?? 0;
  const selectedRangeDeliveryEarnings = deliverySummary?.total.commission ?? 0;
  const selectedRangeTotalEarnings =
    selectedRangePickupEarnings + selectedRangeDeliveryEarnings;
  const selectedRangeTotalOrders =
    (pickupSummary?.total.orderCount ?? 0) +
    (deliverySummary?.total.orderCount ?? 0);

  const isToday = earningsFrom === earningsTo;
  // console.log(isToday);
  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      <div className="container mx-auto">
        <div className="mb-6 space-y-3">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold">Earnings</h1>
              <p className="text-sm text-gray-600">
                View today&apos;s earnings quickly. Use advanced options for
                custom date range.
              </p>
            </div>
            <div className="flex flex-col items-start gap-2 md:flex-row md:items-center">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={resetToToday}
                  className="rounded-lg bg-black px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-gray-800"
                >
                  Today Collection
                </button>
                <button
                  type="button"
                  onClick={() => setShowAdvanceOptions((previous) => !previous)}
                  className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-700 hover:border-gray-400 hover:bg-gray-100"
                >
                  {showAdvanceOptions
                    ? "Hide Advanced Options"
                    : "Advanced Options"}
                </button>
              </div>

              {showAdvanceOptions && (
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
                  <input
                    type="date"
                    value={earningsFrom}
                    onChange={(event) => {
                      const next = event.target.value;
                      setEarningsFrom(next);
                    }}
                    className="w-32 rounded-lg border border-gray-300 px-2 py-1 text-xs text-gray-800 focus:border-black focus:outline-none"
                  />
                  <span className="text-xs text-gray-500">to</span>
                  <input
                    type="date"
                    value={earningsTo}
                    onChange={(event) => {
                      const next = event.target.value;
                      setEarningsTo(next);
                      fetchCashToCollect(next);
                    }}
                    className="w-32 rounded-lg border border-gray-300 px-2 py-1 text-xs text-gray-800 focus:border-black focus:outline-none"
                  />
                  <button
                    type="button"
                    disabled={
                      !earningsFrom || !earningsTo || earningsState.loading
                    }
                    onClick={() => fetchEarnings(earningsFrom, earningsTo)}
                    className={`rounded-lg px-3 py-1 text-xs font-semibold text-white ${
                      !earningsFrom || !earningsTo || earningsState.loading
                        ? "cursor-not-allowed bg-gray-400"
                        : "bg-black hover:bg-gray-900"
                    }`}
                  >
                    OK
                  </button>
                </div>
              )}
              {isToday ? (
                <div className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                  <p className="text-[11px] font-semibold tracking-wide text-gray-500 uppercase">
                    Today&apos;s Earnings
                  </p>
                  <p className="mt-1 text-2xl font-bold text-gray-900">
                    ₹{todaysTotalEarnings.toFixed(2)}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Pickup: ₹{todayPickupCommission.toFixed(2)} (
                    {todayPickupOrders} orders) • Delivery: ₹
                    {todayDeliveryCommission.toFixed(2)} ({todayDeliveryOrders}{" "}
                    orders)
                  </p>
                </div>
              ) : (
                <div className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm">
                  <p className="text-[11px] font-semibold tracking-wide text-gray-500 uppercase">
                    Total Collection
                  </p>
                  <p className="mt-1 text-2xl font-bold text-gray-900">
                    ₹{selectedRangeTotalEarnings.toFixed(2)}
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Pickup: ₹{selectedRangePickupEarnings.toFixed(2)} •
                    Delivery: ₹{selectedRangeDeliveryEarnings.toFixed(2)} •{" "}
                    {selectedRangeTotalOrders} orders
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="text-xs">
            {earningsState.loading && (
              <span className="text-gray-500">Refreshing…</span>
            )}
            {earningsState.error && (
              <span className="text-red-600">{earningsState.error}</span>
            )}
          </div>
        </div>

        {cashToCollect.transactions.length > 0 && (
          <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
              Cash to Collect
            </p>
            <div className="mt-2 flex items-baseline justify-between">
              <p className="text-sm text-gray-600">
                Pending cash from customers before handing over to admin.
              </p>
              <p className="text-lg font-bold text-gray-900">
                ₹{cashToCollect.total.toFixed(2)}
              </p>
            </div>
            <div className="mt-3 max-h-64 divide-y divide-gray-100 overflow-y-auto">
              {cashToCollect.transactions.map((tx) => (
                <div key={tx.id} className="py-2 text-xs text-gray-800">
                  <div className="flex justify-between">
                    <span className="font-mono text-[11px]">#{tx.orderId}</span>
                    <span className="font-semibold">
                      ₹{tx.amount.toFixed(2)}
                    </span>
                  </div>
                  {tx.order && (
                    <div className="mt-1">
                      <p className="text-[11px] text-gray-600">
                        {tx.order.receiver_address}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        {tx.order.cash_payment_type || "Cash"} •{" "}
                        {tx.order.created_at
                          ? new Date(tx.order.created_at).toLocaleString(
                              "en-IN",
                              {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              },
                            )
                          : ""}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            {cashToCollect.loading && (
              <p className="mt-2 text-[11px] text-gray-500">
                Refreshing pending cash…
              </p>
            )}
            {cashToCollect.error && (
              <p className="mt-2 text-[11px] text-red-600">
                {cashToCollect.error}
              </p>
            )}
          </div>
        )}

        <div className="mb-6 grid gap-4 md:grid-cols-2">
          {summaries.map((summary) => (
            <div
              key={summary.role}
              className="cursor-pointer rounded-2xl border border-gray-200 bg-white p-4 shadow-sm hover:border-black"
              onClick={() => {
                setActiveRole(summary.role);
                setShowBreakdown(true);
              }}
            >
              <p className="text-xs font-semibold tracking-wide text-gray-500 uppercase">
                {summary.role === "pickup"
                  ? "As Pickup Partner"
                  : "As Delivery Partner"}
              </p>
              <div className="mt-2 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[11px] tracking-wide text-gray-400 uppercase">
                    Today Collection
                  </p>
                  <p className="text-xl font-bold text-gray-900">
                    ₹{summary.today.commission.toFixed(2)}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    {summary.today.orderCount} orders today
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] tracking-wide text-gray-400 uppercase">
                    Total Collection
                  </p>
                  <p className="text-xl font-bold text-gray-900">
                    ₹{summary.total.commission.toFixed(2)}
                  </p>
                  <p className="text-[11px] text-gray-500">
                    {summary.total.orderCount} total orders
                  </p>
                </div>
              </div>
              <div className="mt-3 flex justify-between text-xs text-gray-600">
                <span>
                  Total Amount ₹{summary.total.deliveryFees.toFixed(2)}
                </span>
                <span>Tips ₹{summary.total.tips.toFixed(2)}</span>
              </div>
            </div>
          ))}
          {summaries.length === 0 &&
            !earningsState.loading &&
            !earningsState.error && (
              <div className="col-span-full rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-10 text-center text-gray-500">
                No earnings found for the selected date range.
              </div>
            )}
        </div>
        {showBreakdown && activeRole && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-4 shadow-xl">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    {activeRole === "pickup"
                      ? "Pickup Partner Earnings"
                      : "Delivery Partner Earnings"}
                  </p>
                  <p className="text-xs text-gray-500">
                    Showing orders from {earningsFrom || "-"} to{" "}
                    {earningsTo || "-"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowBreakdown(false)}
                  className="rounded-full border border-gray-300 px-2 py-1 text-xs text-gray-700 hover:bg-gray-100"
                >
                  Close
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full text-left text-xs">
                  <thead className="border-b bg-gray-50 text-[11px] tracking-wide text-gray-500 uppercase">
                    <tr>
                      <th className="px-3 py-2">Order ID</th>
                      <th className="px-3 py-2">Amount</th>
                      <th className="px-3 py-2">Date & Time</th>
                      <th className="px-3 py-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {(activeRole === "pickup"
                      ? ordersByRole.pickup
                      : ordersByRole.delivery
                    ).map((entry) => (
                      <tr key={entry.orderId} className="text-gray-700">
                        <td className="px-3 py-2 font-mono text-[11px]">
                          {entry.orderId}
                        </td>
                        <td className="px-3 py-2 text-[11px]">
                          ₹{entry.amount.toFixed(2)}
                        </td>
                        <td className="px-3 py-2 text-[11px]">
                          {new Date(entry.createdAt).toLocaleString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </td>
                        <td className="px-3 py-2 text-[11px]">
                          {entry.status}
                        </td>
                      </tr>
                    ))}
                    {(activeRole === "pickup"
                      ? ordersByRole.pickup
                      : ordersByRole.delivery
                    ).length === 0 && (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-3 py-4 text-center text-[11px] text-gray-500"
                        >
                          No orders found in this range.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveryPartnerEarningsPage;
