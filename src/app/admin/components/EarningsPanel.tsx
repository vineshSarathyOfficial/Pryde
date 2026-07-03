"use client";

import React, { useEffect, useMemo, useState } from "react";
import { UserProfile } from "../../services/userService";
import { transferCashTransaction } from "../services/cashPendingService";
import {
  AdminCashReconciliationResponse,
  fetchAdminCashReconciliation,
} from "../services/cashReconciliationService";
import {
  Calendar,
  User,
  Coins,
  Clock,
  CheckCircle,
  ChevronDown,
  Loader2,
  UserCheck,
  AlertCircle,
} from "lucide-react";

interface EarningsPanelProps {
  partners: UserProfile[];
  isDark?: boolean;
}

const EarningsPanel: React.FC<EarningsPanelProps> = ({ partners, isDark = false }) => {
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");
  const [driverFilterId, setDriverFilterId] = useState<string>("");
  const [data, setData] = useState<AdminCashReconciliationResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [bulkLoading, setBulkLoading] = useState(false);
  const [expandedPartner, setExpandedPartner] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Granular button loading indicators
  const [processingTransactions, setProcessingTransactions] = useState<Record<string, boolean>>({});
  const [processingPartnerId, setProcessingPartnerId] = useState<string | null>(null);
  const [receivingAll, setReceivingAll] = useState(false);

  useEffect(() => {
    const today = new Date();
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(today.getDate() - 30);

    const formatDate = (date: Date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    setFromDate(formatDate(thirtyDaysAgo));
    setToDate(formatDate(today));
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
    const effectiveFrom = nextFrom ?? fromDate;
    const effectiveTo = nextTo ?? toDate;
    const effectiveDriverId = nextDriverId ?? driverFilterId;

    if (!effectiveFrom || !effectiveTo) {
      setError("Select date range");
      return;
    }

    setLoading(true);
    setError(null);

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

  useEffect(() => {
    if (fromDate && toDate) {
      void handleLoad(fromDate, toDate, driverFilterId);
    }
  }, [fromDate, toDate]);

  // GROUP PARTNERS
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

  const handleReceivePartnerCash = async (partnerId: string, rows: any[]) => {
    setProcessingPartnerId(partnerId);
    try {
      await Promise.all(
        rows.map((row) => transferCashTransaction(row.transactionId)),
      );
      await handleLoad();
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Failed to settle partner cash");
    } finally {
      setProcessingPartnerId(null);
    }
  };

  const handleSingleReceive = async (transactionId: string) => {
    setProcessingTransactions((prev) => ({ ...prev, [transactionId]: true }));
    try {
      const result = await transferCashTransaction(transactionId);
      if (result.success) {
        await handleLoad();
      } else {
        setError(result.error?.message || "Failed to settle cash transaction");
      }
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Unexpected error reconciling cash");
    } finally {
      setProcessingTransactions((prev) => ({ ...prev, [transactionId]: false }));
    }
  };

  const handleReceiveAll = async () => {
    if (!data?.pending.rows.length) return;
    setReceivingAll(true);
    try {
      await Promise.all(
        data.pending.rows.map((row) =>
          transferCashTransaction(row.transactionId),
        ),
      );
      await handleLoad();
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Failed to settle all pending cash");
    } finally {
      setReceivingAll(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* FILTERS */}
      <div className={
        isDark
          ? "rounded-3xl border border-slate-900 bg-slate-900/30 backdrop-blur-md p-5 shadow-2xl transition"
          : "rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition"
      }>
        <div className="flex flex-wrap items-end gap-4">
          {/* FROM */}
          <div className="flex flex-col min-w-[140px] flex-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 select-none">
              <Calendar className="h-3 w-3 text-emerald-500" />
              From Date
            </span>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className={`mt-1.5 rounded-xl border px-3 py-2 text-xs font-semibold outline-none transition cursor-pointer ${
                isDark
                  ? "bg-slate-950 border-slate-800 text-slate-205 text-slate-200 focus:border-emerald-500/50"
                  : "bg-slate-50 border-slate-200 text-slate-700 focus:border-black"
              }`}
            />
          </div>

          {/* TO */}
          <div className="flex flex-col min-w-[140px] flex-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 select-none">
              <Calendar className="h-3 w-3 text-emerald-500" />
              To Date
            </span>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className={`mt-1.5 rounded-xl border px-3 py-2 text-xs font-semibold outline-none transition cursor-pointer ${
                isDark
                  ? "bg-slate-950 border-slate-800 text-slate-200 focus:border-emerald-500/50"
                  : "bg-slate-50 border-slate-200 text-slate-700 focus:border-black"
              }`}
            />
          </div>

          {/* DRIVER */}
          <div className="flex flex-col min-w-[200px] flex-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5 select-none">
              <User className="h-3 w-3 text-emerald-500" />
              Delivery Partner
            </span>
            <select
              value={driverFilterId}
              onChange={(e) => {
                const next = e.target.value;
                setDriverFilterId(next);
                void handleLoad(fromDate, toDate, next);
              }}
              className={`mt-1.5 rounded-xl border px-3 py-2 text-xs font-semibold outline-none transition cursor-pointer ${
                isDark
                  ? "bg-slate-950 border-slate-800 text-slate-200 focus:border-emerald-500/50"
                  : "bg-slate-50 border-slate-200 text-slate-700 focus:border-black"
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

          {/* LOAD */}
          <button
            onClick={() => void handleLoad()}
            disabled={loading}
            className={`rounded-2xl px-5 py-2.5 text-xs font-bold transition active:scale-[0.98] shadow-sm flex items-center gap-2 ${
              isDark ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700" : "bg-black text-white hover:opacity-90"
            }`}
          >
            {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {loading ? "Loading..." : "Load Data"}
          </button>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="rounded-2xl border bg-red-950/20 border-red-900/30 p-4 flex items-start gap-3 text-xs font-semibold">
          <AlertCircle className="h-5 w-5 shrink-0 text-red-500" />
          <p className="text-red-400">{error}</p>
        </div>
      )}

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {/* TODAY */}
        <div className={`rounded-3xl border p-5 shadow-sm transition-all duration-300 hover:scale-[1.01] flex items-start justify-between ${
          isDark
            ? "bg-slate-900/50 border-slate-900 text-white shadow-[0_4px_20px_rgba(0,0,0,0.2)]"
            : "bg-white border-slate-200/60 text-slate-900 shadow-sm"
        }`}>
          <div>
            <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
              Today Collection
            </p>
            <p className="mt-2 text-2xl font-extrabold tracking-tight">
              ₹{todayCollection.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
            <Coins className="h-5 w-5" />
          </div>
        </div>

        {/* PENDING */}
        <div className={`rounded-3xl border p-5 shadow-sm transition-all duration-300 hover:scale-[1.01] flex items-start justify-between ${
          isDark
            ? "bg-yellow-950/20 border-yellow-900/30 text-yellow-400 shadow-[0_4px_25px_rgba(234,179,8,0.06)]"
            : "bg-yellow-50/40 border-yellow-100/50 text-yellow-900 shadow-sm"
        }`}>
          <div>
            <p className="text-[10px] font-bold tracking-wider uppercase opacity-85">
              Pending
            </p>
            <p className="mt-2 text-2xl font-extrabold tracking-tight">
              ₹{pendingCollection.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="p-2.5 rounded-2xl bg-yellow-100/40 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 shrink-0">
            <Clock className="h-5 w-5 animate-pulse" />
          </div>
        </div>

        {/* SETTLED */}
        <div className={`rounded-3xl border p-5 shadow-sm transition-all duration-300 hover:scale-[1.01] flex items-start justify-between ${
          isDark
            ? "bg-emerald-950/20 border-emerald-900/30 text-emerald-400 shadow-[0_4px_25px_rgba(16,185,129,0.06)]"
            : "bg-emerald-50/40 border-emerald-100/50 text-emerald-700 shadow-sm"
        }`}>
          <div>
            <p className="text-[10px] font-bold tracking-wider uppercase opacity-85">
              Settled
            </p>
            <p className="mt-2 text-2xl font-extrabold tracking-tight">
              ₹{settledCollection.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </p>
          </div>
          <div className="p-2.5 rounded-2xl bg-emerald-100/40 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 shrink-0">
            <CheckCircle className="h-5 w-5" />
          </div>
        </div>

        {/* PARTNERS */}
        <div className={`rounded-3xl border p-5 shadow-sm transition-all duration-300 hover:scale-[1.01] flex items-start justify-between ${
          isDark
            ? "bg-blue-950/20 border-blue-900/30 text-blue-400 shadow-[0_4px_25px_rgba(59,130,246,0.06)]"
            : "bg-blue-50/40 border-blue-100/50 text-blue-900 shadow-sm"
        }`}>
          <div>
            <p className="text-[10px] font-bold tracking-wider uppercase opacity-85">
              Pending Partners
            </p>
            <p className="mt-2 text-2xl font-extrabold tracking-tight">
              {pendingPartnersCount}
            </p>
          </div>
          <div className="p-2.5 rounded-2xl bg-blue-100/40 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 shrink-0">
            <UserCheck className="h-5 w-5" />
          </div>
        </div>
      </div>

      {/* HEADER SECTION */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <h3 className={`text-lg font-bold tracking-tight ${isDark ? "text-white" : "text-black"}`}>
            Delivery Partners
          </h3>
          <p className="text-xs font-semibold text-slate-400">Pending cash collection receipts</p>
        </div>

        {groupedPartners.length > 0 && (
          <button
            onClick={handleReceiveAll}
            disabled={bulkLoading || receivingAll || processingPartnerId !== null}
            className={`rounded-2xl px-5 py-3 text-xs font-bold transition active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 ${
              isDark ? "bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700" : "bg-black text-white hover:opacity-90"
            }`}
          >
            {receivingAll && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {receivingAll ? "Receiving All..." : "Receive All"}
          </button>
        )}
      </div>

      {/* EMPTY */}
      {!loading && groupedPartners.length === 0 && (
        <div className={`rounded-3xl border p-12 text-center shadow-sm ${
          isDark ? "bg-slate-900/20 border-slate-900 text-slate-400" : "bg-white border-slate-200 text-slate-500"
        }`}>
          <p className="text-sm font-semibold">No pending cash for this range</p>
        </div>
      )}

      {/* PARTNERS COLLAPSE ITEMS */}
      <div className="space-y-4">
        {groupedPartners.map((partner: any) => {
          const isExpanded = expandedPartner === partner.partnerId;
          const isPartnerProcessing = processingPartnerId === partner.partnerId;

          return (
            <div
              key={partner.partnerId}
              className={`overflow-hidden rounded-3xl border transition-all duration-300 ${
                isDark
                  ? `bg-slate-900/30 border-slate-900 ${isExpanded ? "ring-1 ring-emerald-500/20" : "hover:border-slate-800"}`
                  : `bg-white border-slate-200/60 shadow-sm ${isExpanded ? "ring-1 ring-slate-100" : ""}`
              }`}
            >
              {/* TOP BAR */}
              <div 
                onClick={() => setExpandedPartner(isExpanded ? null : partner.partnerId)}
                className="p-5 cursor-pointer select-none transition-colors dark:hover:bg-slate-900/10 hover:bg-slate-50/50"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* LEFT: Avatar + Name + Badges */}
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-base font-extrabold text-white shadow-sm">
                      {(partner.partnerName || "P").charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4 className={`text-base font-bold ${isDark ? "text-white" : "text-black"}`}>
                        {partner.partnerName}
                      </h4>
                      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                        <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold border ${
                          isDark 
                            ? "bg-slate-950 border-slate-900 text-slate-400" 
                            : "bg-slate-50 border-slate-100 text-slate-500"
                        }`}>
                          {partner.rows.length} pending order{partner.rows.length === 1 ? "" : "s"}
                        </span>
                        {isExpanded && (
                          <span className="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/25 animate-pulse">
                            Viewing details
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* RIGHT: Cash Amount + Actions */}
                  <div className="flex items-center justify-between sm:justify-end gap-5">
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Cash</p>
                      <p className={`mt-0.5 text-2xl font-extrabold tracking-tight ${isDark ? "text-emerald-450 text-emerald-400" : "text-emerald-700"}`}>
                        ₹{partner.totalAmount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                      </p>
                    </div>

                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      {/* RECEIVE */}
                      <button
                        onClick={() => handleReceivePartnerCash(partner.partnerId, partner.rows)}
                        disabled={bulkLoading || isPartnerProcessing || receivingAll}
                        className="rounded-2xl bg-emerald-600 hover:bg-emerald-500 px-4.5 py-3 text-xs font-bold text-white shadow-sm transition active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5"
                      >
                        {(isPartnerProcessing || (bulkLoading && processingPartnerId === partner.partnerId)) && (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        )}
                        Receive Cash
                      </button>

                      {/* VIEW TOGGLE */}
                      <button
                        onClick={() => setExpandedPartner(isExpanded ? null : partner.partnerId)}
                        className={`rounded-2xl border p-3 text-xs font-bold transition active:scale-[0.98] ${
                          isDark
                            ? "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        <ChevronDown className={`h-4 w-4 transition-transform duration-305 ${isExpanded ? "transform rotate-180" : ""}`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* ORDERS */}
              {isExpanded && (
                <div className={`border-t p-5 ${isDark ? "border-slate-900 bg-slate-950/20" : "border-slate-100 bg-slate-50/50"}`}>
                  <div className="space-y-4">
                    {partner.rows.map((row: any) => {
                      const isRowProcessing = processingTransactions[row.transactionId];
                      return (
                        <div
                          key={row.transactionId}
                          className={`rounded-2xl border p-4.5 transition-all duration-300 ${
                            isDark
                              ? "bg-slate-900/60 border-slate-900/80 hover:bg-slate-900/80"
                              : "bg-white border-slate-200/80 hover:border-slate-300 shadow-xs"
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            {/* LEFT DETAIL */}
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className={`text-sm font-mono font-black tracking-tight ${isDark ? "text-slate-200" : "text-slate-900"}`}>
                                  #{row.orderId}
                                </span>
                                <span className={`px-2 py-0.5 rounded-md text-[9px] font-extrabold uppercase border ${
                                  row.order?.cash_payment_type === "COP"
                                    ? "bg-blue-500/10 text-blue-500 border-blue-500/25"
                                    : "bg-emerald-500/10 text-emerald-500 border-emerald-500/25"
                                }`}>
                                  {row.order?.cash_payment_type || "COD"}
                                </span>
                              </div>
                              <p className={`mt-2 text-xs font-semibold leading-relaxed ${isDark ? "text-slate-400" : "text-slate-600"}`}>
                                <span className="font-bold text-slate-500 dark:text-slate-500">Delivery: </span>
                                {row.order?.receiver_address || "No address provided"}
                              </p>
                              
                              <p className="mt-2.5 flex items-center gap-1.5 text-[10px] text-slate-450 dark:text-slate-550 text-slate-400 font-bold">
                                <Clock className="h-3 w-3 text-slate-500" />
                                Collected: {row.paymentTime
                                  ? new Date(row.paymentTime).toLocaleString("en-IN", {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })
                                  : "Unknown date"}
                              </p>
                            </div>

                            {/* RIGHT ACTION */}
                            <div className="flex items-center justify-between sm:justify-end gap-5 border-t border-slate-100 dark:border-slate-900 pt-3 sm:pt-0 sm:border-0 shrink-0">
                              <div className="text-left sm:text-right">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Order Cash</p>
                                <p className={`mt-0.5 text-lg font-black tracking-tight ${isDark ? "text-white" : "text-black"}`}>
                                  ₹{row.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                                </p>
                              </div>

                              <button
                                type="button"
                                disabled={isRowProcessing || bulkLoading || isPartnerProcessing || receivingAll}
                                onClick={() => handleSingleReceive(row.transactionId)}
                                className={`rounded-xl px-4 py-2 text-xs font-bold transition active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 ${
                                  isDark ? "bg-slate-800 hover:bg-slate-700 text-slate-205 text-slate-200 border border-slate-700" : "bg-black text-white hover:opacity-95"
                                }`}
                              >
                                {isRowProcessing && <Loader2 className="h-3 w-3 animate-spin text-emerald-500" />}
                                Receive
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EarningsPanel;
