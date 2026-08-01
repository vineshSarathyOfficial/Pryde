"use client";

import React, { useEffect, useMemo, useState } from "react";
import { UserProfile } from "../../services/userService";
import { OrderData } from "../../services/orderService";
import { transferCashTransaction } from "../services/cashPendingService";
import {
  AdminCashReconciliationResponse,
  fetchAdminCashReconciliation,
} from "../services/cashReconciliationService";

interface EarningsPanelProps {
  partners: UserProfile[];
  orders: OrderData[];
  isDark?: boolean;
}

const parseLocalDate = (dateStr: string) => {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const EarningsPanel: React.FC<EarningsPanelProps> = ({
  partners,
  orders,
  isDark = false,
}) => {
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");
  const [inputFromDate, setInputFromDate] = useState<string>("");
  const [inputToDate, setInputToDate] = useState<string>("");
  const [driverFilterId, setDriverFilterId] = useState<string>("");
  const [data, setData] = useState<AdminCashReconciliationResponse | null>(
    null,
  );
  const [loading, setLoading] = useState(false);
  const [bulkLoading, setBulkLoading] = useState(false);
  const [expandedPartner, setExpandedPartner] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Initialize dates and run initial load
  useEffect(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayString = `${year}-${month}-${day}`;

    setInputFromDate(todayString);
    setInputToDate(todayString);
    setFromDate(todayString);
    setToDate(todayString);

    // Trigger initial load immediately
    void handleLoad(todayString, todayString, driverFilterId);
  }, []);

  const deliveryPartnerOptions = useMemo(
    () =>
      partners.map((partner) => ({
        id: partner.id,
        label: partner.full_name || partner.phone || partner.id,
      })),
    [partners],
  );

  const handleLoad = async (
    nextFrom?: string,
    nextTo?: string,
    nextDriverId?: string,
  ) => {
    const effectiveFrom = nextFrom ?? inputFromDate;
    const effectiveTo = nextTo ?? inputToDate;
    const effectiveDriverId = nextDriverId ?? driverFilterId;

    if (!effectiveFrom || !effectiveTo) {
      setError("Select date range");
      return;
    }

    setLoading(true);
    setError(null);

    // Sync active filter boundaries
    setFromDate(effectiveFrom);
    setToDate(effectiveTo);

    try {
      const result = await fetchAdminCashReconciliation({
        from: effectiveFrom,
        to: effectiveTo,
        driverId: effectiveDriverId || undefined,
      });

      if (!result.success || !result.data) {
        setError(result.error?.message || "Failed to fetch reconciliation");
        return;
      }

      setData(result.data);
    } catch (err: any) {
      setError(err?.message || "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  // Group partners using raw fetched data
  const groupedPartners = useMemo(() => {
    if (!data?.pending.rows) return [];

    const grouped: Record<string, any> = {};

    data.pending.rows.forEach((row) => {
      const partnerId = row.collector.id;

      if (!grouped[partnerId]) {
        grouped[partnerId] = {
          partnerId,
          partnerName: row.collector.name,
          totalAmount: 0,
          rows: [],
        };
      }

      grouped[partnerId].totalAmount += row.amount;
      grouped[partnerId].rows.push(row);
    });

    return Object.values(grouped);
  }, [data]);

  const todayCollection = data?.summary.totalCollected || 0;
  const pendingCollection = data?.summary.pendingTotal || 0;
  const settledCollection = todayCollection - pendingCollection;
  const pendingPartnersCount = groupedPartners.length;

  const completedEarnings = useMemo(() => {
    return orders
      .filter((order) => order.status === "delivered")
      .reduce((acc, order) => acc + Number(order.amount || 0), 0);
  }, [orders]);

  const pendingEarnings = useMemo(() => {
    return orders
      .filter(
        (order) => order.status !== "delivered" && order.status !== "cancelled",
      )
      .reduce((acc, order) => acc + Number(order.amount || 0), 0);
  }, [orders]);

  const handleReceivePartnerCash = async (rows: any[]) => {
    try {
      setBulkLoading(true);
      await Promise.all(
        rows.map((row) => transferCashTransaction(row.transactionId)),
      );
      await handleLoad(inputFromDate, inputToDate, driverFilterId);
    } catch (err) {
      console.error(err);
    } finally {
      setBulkLoading(false);
    }
  };

  const handleReceiveAll = async () => {
    if (!data?.pending.rows.length) return;
    try {
      setBulkLoading(true);
      await Promise.all(
        data.pending.rows.map((row) =>
          transferCashTransaction(row.transactionId),
        ),
      );
      await handleLoad(inputFromDate, inputToDate, driverFilterId);
    } catch (err) {
      console.error(err);
    } finally {
      setBulkLoading(false);
    }
  };

  const clearDateFilters = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    const todayString = `${year}-${month}-${day}`;

    setInputFromDate(todayString);
    setInputToDate(todayString);
    setFromDate(todayString);
    setToDate(todayString);
    setDriverFilterId("");
    void handleLoad(todayString, todayString, "");
  };

  return (
    <div className="space-y-5">
      {/* 1. FILTERS BLOCK */}
      <div
        className={`rounded-3xl border p-5 shadow-lg ${
          isDark
            ? "border-slate-800 bg-slate-900/50 text-white"
            : "border-slate-200 bg-white text-slate-800"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex-col text-lg font-bold tracking-wider text-slate-400 uppercase">
            Earnings Filter Options
          </div>
          <div className="flex flex-wrap items-end gap-4">
            {/* FROM */}
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-400">From</span>
              <input
                type="date"
                value={inputFromDate}
                onClick={(e) => {
                  try {
                    e.currentTarget.showPicker();
                  } catch (err) {
                    console.error(err);
                  }
                }}
                onChange={(e) => setInputFromDate(e.target.value)}
                className={`mt-1.5 cursor-pointer rounded-xl border px-3 py-2 text-sm font-bold outline-none ${
                  isDark
                    ? "border-slate-800 bg-slate-950 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    : "border-gray-250 bg-white text-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                }`}
              />
            </div>

            {/* TO */}
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-400">To</span>
              <input
                type="date"
                value={inputToDate}
                onClick={(e) => {
                  try {
                    e.currentTarget.showPicker();
                  } catch (err) {
                    console.error(err);
                  }
                }}
                onChange={(e) => setInputToDate(e.target.value)}
                className={`mt-1.5 cursor-pointer rounded-xl border px-3 py-2 text-sm font-bold outline-none ${
                  isDark
                    ? "border-slate-800 bg-slate-950 text-white focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    : "border-gray-250 bg-white text-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                }`}
              />
            </div>

            {/* DELIVERY PARTNER SELECT */}
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-slate-400">
                Delivery Partner
              </span>
              <select
                value={driverFilterId}
                onChange={(e) => {
                  const next = e.target.value;
                  setDriverFilterId(next);
                }}
                className={`mt-1.5 cursor-pointer rounded-xl border px-3 py-2 text-sm font-bold outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 ${
                  isDark
                    ? "border-slate-800 bg-slate-950 text-white"
                    : "border-gray-250 bg-white text-slate-800"
                }`}
              >
                <option value="">All Partners</option>
                {deliveryPartnerOptions.map((partner) => (
                  <option key={partner.id} value={partner.id}>
                    {partner.label}
                  </option>
                ))}
              </select>
            </div>

            {/* LOAD BUTTON */}
            <button
              type="button"
              onClick={() =>
                void handleLoad(inputFromDate, inputToDate, driverFilterId)
              }
              disabled={loading}
              className={`rounded-2xl px-5 py-2.5 text-sm font-bold shadow-sm transition active:scale-[0.98] disabled:opacity-50 ${
                isDark
                  ? "bg-slate-100 text-slate-950 hover:bg-white"
                  : "bg-black text-white hover:opacity-90"
              }`}
            >
              {loading ? "Loading..." : "Load Data"}
            </button>

            {(fromDate ||
              toDate ||
              inputFromDate ||
              inputToDate ||
              driverFilterId) && (
              <button
                type="button"
                onClick={clearDateFilters}
                className="pb-2.5 text-xs font-bold text-rose-500 hover:underline"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div
          className={`rounded-2xl border p-4 ${
            isDark
              ? "border-rose-950 bg-rose-500/10 text-rose-400"
              : "border-red-100 bg-red-50 text-red-600"
          }`}
        >
          <p className="text-sm font-semibold">{error}</p>
        </div>
      )}

      {/* 2. STATS SUMMARY CARDS */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {/* TOTAL EARNINGS */}
        <div
          className={`rounded-3xl border p-4 shadow-sm ${
            isDark
              ? "border-slate-850 bg-slate-900/40 text-white"
              : "text-slate-850 border-gray-200 bg-white"
          }`}
        >
          <p className="text-[10px] font-bold tracking-wide text-slate-400 uppercase">
            Total Earnings (All Time)
          </p>
          <p className="mt-2 text-xl font-extrabold text-indigo-400">
            ₹
            {completedEarnings.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
            })}
          </p>
          <p className="mt-1 text-[10px] font-semibold text-slate-400">
            Pending: ₹
            {pendingEarnings.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
            })}
          </p>
        </div>

        {/* TODAY */}
        <div
          className={`rounded-3xl border p-4 shadow-sm ${
            isDark
              ? "border-slate-850 bg-slate-900/40 text-white"
              : "text-slate-850 border-gray-200 bg-white"
          }`}
        >
          <p className="text-[10px] font-bold tracking-wide text-slate-400 uppercase">
            Total Collection
          </p>
          <p className="mt-2 text-xl font-extrabold text-indigo-400">
            ₹{todayCollection.toFixed(2)}
          </p>
        </div>

        {/* PENDING */}
        <div
          className={`rounded-3xl border p-4 shadow-sm ${
            isDark
              ? "border-yellow-950 bg-yellow-500/5 text-white"
              : "border-yellow-100 bg-yellow-50 text-yellow-900"
          }`}
        >
          <p className="text-[10px] font-bold tracking-wide text-yellow-500 uppercase">
            Pending
          </p>
          <p className="mt-2 text-xl font-extrabold text-yellow-500">
            ₹{pendingCollection.toFixed(2)}
          </p>
        </div>

        {/* SETTLED */}
        <div
          className={`rounded-3xl border p-4 shadow-sm ${
            isDark
              ? "border-emerald-950 bg-emerald-500/5 text-white"
              : "border-emerald-100 bg-emerald-50 text-emerald-900"
          }`}
        >
          <p className="text-[10px] font-bold tracking-wide text-emerald-500 uppercase">
            Settled
          </p>
          <p className="mt-2 text-xl font-extrabold text-emerald-400">
            ₹{settledCollection.toFixed(2)}
          </p>
        </div>

        {/* PARTNERS */}
        <div
          className={`rounded-3xl border p-4 shadow-sm ${
            isDark
              ? "border-blue-950 bg-blue-500/5 text-white"
              : "border-blue-100 bg-blue-50 text-blue-900"
          }`}
        >
          <p className="text-[10px] font-bold tracking-wide text-blue-500 uppercase">
            Pending Partners
          </p>
          <p className="mt-2 text-xl font-extrabold text-blue-400">
            {pendingPartnersCount}
          </p>
        </div>
      </div>

      {/* 3. HEADLINE */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <h3
            className={`text-base font-bold ${isDark ? "text-slate-100" : "text-slate-900"}`}
          >
            Delivery Partners
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Pending cash collection matching criteria
          </p>
        </div>

        {groupedPartners.length > 0 && (
          <button
            type="button"
            onClick={handleReceiveAll}
            disabled={bulkLoading}
            className={`rounded-2xl px-5 py-2.5 text-xs font-bold shadow-sm transition active:scale-[0.98] ${
              isDark
                ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                : "bg-emerald-600 text-white hover:bg-emerald-700"
            }`}
          >
            {bulkLoading ? "Receiving..." : "Receive All"}
          </button>
        )}
      </div>

      {/* EMPTY PLACEHOLDER */}
      {!loading && groupedPartners.length === 0 && (
        <div
          className={`rounded-3xl border p-10 text-center shadow-sm ${
            isDark
              ? "border-slate-800 bg-slate-900/20 text-slate-400"
              : "border-gray-150 bg-white text-gray-500"
          }`}
        >
          <p className="text-sm italic">
            No pending cash for the selected scope
          </p>
        </div>
      )}

      {/* 4. PARTNERS LIST */}
      <div className="space-y-4">
        {groupedPartners.map((partner: any) => (
          <div
            key={partner.partnerId}
            className={`overflow-hidden rounded-3xl border shadow-md transition-all ${
              isDark
                ? "border-slate-800 bg-slate-900/30 text-white"
                : "border-gray-200 bg-white text-slate-800"
            }`}
          >
            {/* TOP CARD DETAILS */}
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                {/* LEFT */}
                <div>
                  <p className="text-base font-bold">{partner.partnerName}</p>
                  <p className="mt-0.5 text-xs font-semibold text-slate-400">
                    {partner.rows.length} Order
                    {partner.rows.length === 1 ? "" : "s"}
                  </p>
                  <p className="mt-3.5 text-2xl font-extrabold text-indigo-400">
                    ₹{partner.totalAmount.toFixed(2)}
                  </p>
                </div>

                {/* RIGHT ACTIONS */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleReceivePartnerCash(partner.rows)}
                    disabled={bulkLoading}
                    className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98]"
                  >
                    Receive Cash
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedPartner(
                        expandedPartner === partner.partnerId
                          ? null
                          : partner.partnerId,
                      )
                    }
                    className={`rounded-xl border px-4 py-2 text-xs font-bold transition active:scale-[0.98] ${
                      isDark
                        ? "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                        : "border-gray-250 bg-white text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {expandedPartner === partner.partnerId
                      ? "Hide Orders"
                      : "View Orders"}
                  </button>
                </div>
              </div>
            </div>

            {/* EXPANDED ORDERS DETAILS */}
            {expandedPartner === partner.partnerId && (
              <div
                className={`space-y-3 border-t p-4 ${
                  isDark
                    ? "border-slate-800/80 bg-slate-950/40"
                    : "border-slate-100 bg-slate-50"
                }`}
              >
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {partner.rows.map((row: any) => (
                    <div
                      key={row.transactionId}
                      className={`rounded-2xl border p-4 shadow-sm ${
                        isDark
                          ? "border-slate-800/80 bg-slate-900/40 text-white"
                          : "border-gray-200 bg-white text-slate-800"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        {/* LEFT */}
                        <div className="min-w-0">
                          <p className="font-mono text-xs font-bold">
                            #{row.orderId}
                          </p>
                          <p
                            className="mt-1.5 max-w-[200px] truncate text-xs text-slate-400"
                            title={row.order?.receiver_address}
                          >
                            {row.order?.receiver_address ||
                              "No address provided"}
                          </p>
                          <p className="mt-2 text-[10px] font-semibold text-slate-500">
                            {row.paymentTime
                              ? new Date(row.paymentTime).toLocaleString(
                                  "en-IN",
                                  {
                                    day: "2-digit",
                                    month: "short",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  },
                                )
                              : "-"}
                          </p>
                        </div>

                        {/* RIGHT */}
                        <div className="flex flex-col items-end gap-2 whitespace-nowrap">
                          <p className="text-base font-extrabold text-indigo-400">
                            ₹{row.amount.toFixed(2)}
                          </p>

                          <button
                            type="button"
                            onClick={async () => {
                              await transferCashTransaction(row.transactionId);
                              await handleLoad(
                                inputFromDate,
                                inputToDate,
                                driverFilterId,
                              );
                            }}
                            className={`rounded-xl px-3 py-1.5 text-xs font-bold shadow-sm transition active:scale-[0.98] ${
                              isDark
                                ? "bg-slate-100 text-slate-950 hover:bg-white"
                                : "bg-black text-white hover:opacity-90"
                            }`}
                          >
                            Receive
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default EarningsPanel;
