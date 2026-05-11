"use client";

import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import { UserProfile } from "../../services/userService";

import { transferCashTransaction } from "../services/cashPendingService";

import {
  AdminCashReconciliationResponse,
  fetchAdminCashReconciliation,
} from "../services/cashReconciliationService";

interface EarningsPanelProps {
  partners: UserProfile[];
}

const EarningsPanel: React.FC<
  EarningsPanelProps
> = ({ partners }) => {
  const [fromDate, setFromDate] =
    useState<string>("");

  const [toDate, setToDate] =
    useState<string>("");

  const [driverFilterId, setDriverFilterId] =
    useState<string>("");

  const [data, setData] =
    useState<AdminCashReconciliationResponse | null>(
      null
    );

  const [loading, setLoading] =
    useState(false);

  const [bulkLoading, setBulkLoading] =
    useState(false);

  const [expandedPartner, setExpandedPartner] =
    useState<string | null>(null);

  const [error, setError] = useState<
    string | null
  >(null);

  useEffect(() => {
    const today = new Date();

    const year = today.getFullYear();

    const month = String(
      today.getMonth() + 1
    ).padStart(2, "0");

    const day = String(
      today.getDate()
    ).padStart(2, "0");

    const todayString = `${year}-${month}-${day}`;

    setFromDate(todayString);
    setToDate(todayString);
  }, []);

  const deliveryPartnerOptions = useMemo(
    () =>
      partners.map((partner) => ({
        id: partner.id,
        label:
          partner.full_name ||
          partner.phone ||
          partner.id,
      })),
    [partners]
  );

  const handleLoad = async (
    nextFrom?: string,
    nextTo?: string,
    nextDriverId?: string
  ) => {
    const effectiveFrom =
      nextFrom ?? fromDate;

    const effectiveTo =
      nextTo ?? toDate;

    const effectiveDriverId =
      nextDriverId ?? driverFilterId;

    if (!effectiveFrom || !effectiveTo) {
      setError("Select date range");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result =
        await fetchAdminCashReconciliation({
          from: effectiveFrom,
          to: effectiveTo,
          driverId:
            effectiveDriverId || undefined,
        });

      if (
        !result.success ||
        !result.data
      ) {
        setError(
          result.error?.message ||
            "Failed to fetch reconciliation"
        );

        return;
      }

      setData(result.data);
    } catch (err: any) {
      setError(
        err?.message || "Unexpected error"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (fromDate && toDate) {
      void handleLoad(
        fromDate,
        toDate,
        driverFilterId
      );
    }
  }, [fromDate, toDate]);

  // GROUP PARTNERS
  const groupedPartners = useMemo(() => {
    if (!data?.pending.rows) return [];

    const grouped: Record<string, any> =
      {};

    data.pending.rows.forEach((row) => {
      const partnerId =
        row.collector.id;

      if (!grouped[partnerId]) {
        grouped[partnerId] = {
          partnerId,
          partnerName:
            row.collector.name,
          totalAmount: 0,
          rows: [],
        };
      }

      grouped[partnerId].totalAmount +=
        row.amount;

      grouped[partnerId].rows.push(row);
    });

    return Object.values(grouped);
  }, [data]);

  const todayCollection =
    data?.summary.totalCollected || 0;

  const pendingCollection =
    data?.summary.pendingTotal || 0;

  const settledCollection =
    todayCollection - pendingCollection;

  const pendingPartnersCount =
    groupedPartners.length;

  const handleReceivePartnerCash =
    async (rows: any[]) => {
      try {
        setBulkLoading(true);

        await Promise.all(
          rows.map((row) =>
            transferCashTransaction(
              row.transactionId
            )
          )
        );

        await handleLoad();
      } catch (err) {
        console.error(err);
      } finally {
        setBulkLoading(false);
      }
    };

  const handleReceiveAll =
    async () => {
      if (!data?.pending.rows.length)
        return;

      try {
        setBulkLoading(true);

        await Promise.all(
          data.pending.rows.map((row) =>
            transferCashTransaction(
              row.transactionId
            )
          )
        );

        await handleLoad();
      } catch (err) {
        console.error(err);
      } finally {
        setBulkLoading(false);
      }
    };

  return (
    <div className="space-y-5">
      {/* FILTERS */}
      <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-end gap-3">
          {/* FROM */}
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-gray-400">
              From
            </span>

            <input
              type="date"
              value={fromDate}
              onChange={(e) =>
                setFromDate(e.target.value)
              }
              className="mt-1 rounded-xl border border-gray-200 text-gray-400 px-3 py-2 text-sm outline-none focus:border-black"
            />
          </div>

          {/* TO */}
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-gray-400">
              To
            </span>

            <input
              type="date"
              value={toDate}
              onChange={(e) =>
                setToDate(e.target.value)
              }
              className="mt-1 rounded-xl bg-gray-50 border border-gray-200 text-gray-400 px-3 py-2 text-sm outline-none focus:border-black"
            />
          </div>

          {/* DRIVER */}
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-gray-400">
              Delivery Partner
            </span>

            <select
              value={driverFilterId}
              onChange={(e) => {
                const next =
                  e.target.value;

                setDriverFilterId(next);

                void handleLoad(
                  fromDate,
                  toDate,
                  next
                );
              }}
              className="mt-1 rounded-xl bg-gray-50 border border-gray-200 text-gray-400 px-3 py-2 text-sm outline-none focus:border-black"
            >
              <option value="">
                All
              </option>

              {deliveryPartnerOptions.map(
                (partner) => (
                  <option
                    key={partner.id}
                    value={partner.id}
                  >
                    {partner.label}
                  </option>
                )
              )}
            </select>
          </div>

          {/* LOAD */}
          <button
            onClick={() =>
              void handleLoad()
            }
            disabled={loading}
            className="rounded-2xl bg-black px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98]"
          >
            {loading
              ? "Loading..."
              : "Load Data"}
          </button>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="rounded-2xl border border-red-100 bg-red-50 p-4">
          <p className="text-sm font-medium text-red-600">
            {error}
          </p>
        </div>
      )}

      {/* SUMMARY */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {/* TODAY */}
        <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            Today Collection
          </p>

          <p className="mt-2 text-2xl font-bold text-black">
            ₹{todayCollection.toFixed(2)}
          </p>
        </div>

        {/* PENDING */}
        <div className="rounded-3xl border border-yellow-100 bg-yellow-50 p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-yellow-700">
            Pending
          </p>

          <p className="mt-2 text-2xl font-bold text-yellow-900">
            ₹{pendingCollection.toFixed(2)}
          </p>
        </div>

        {/* SETTLED */}
        <div className="rounded-3xl border border-emerald-100 bg-emerald-50 p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            Settled
          </p>

          <p className="mt-2 text-2xl font-bold text-emerald-900">
            ₹{settledCollection.toFixed(2)}
          </p>
        </div>

        {/* PARTNERS */}
        <div className="rounded-3xl border border-blue-100 bg-blue-50 p-4 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">
            Pending Partners
          </p>

          <p className="mt-2 text-2xl font-bold text-blue-900">
            {pendingPartnersCount}
          </p>
        </div>
      </div>

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-black">
            Delivery Partners
          </h3>

          <p className="text-sm text-gray-500">
            Pending cash collection
          </p>
        </div>

        {groupedPartners.length >
          0 && (
          <button
            onClick={
              handleReceiveAll
            }
            disabled={bulkLoading}
            className="rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98]"
          >
            {bulkLoading
              ? "Receiving..."
              : "Receive All"}
          </button>
        )}
      </div>

      {/* EMPTY */}
      {!loading &&
        groupedPartners.length ===
          0 && (
          <div className="rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm">
            <p className="text-gray-500">
              No pending cash for
              this range
            </p>
          </div>
        )}

      {/* PARTNERS */}
      <div className="space-y-4">
        {groupedPartners.map(
          (partner: any) => (
            <div
              key={
                partner.partnerId
              }
              className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm"
            >
              {/* TOP */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  {/* LEFT */}
                  <div>
                    <p className="text-lg font-bold text-black">
                      {
                        partner.partnerName
                      }
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {
                        partner.rows
                          .length
                      }{" "}
                      Orders
                    </p>

                    <p className="mt-3 text-3xl font-bold text-black">
                      ₹
                      {partner.totalAmount.toFixed(
                        2
                      )}
                    </p>
                  </div>

                  {/* RIGHT */}
                  <div className="flex flex-col gap-2">
                    {/* RECEIVE */}
                    <button
                      onClick={() =>
                        handleReceivePartnerCash(
                          partner.rows
                        )
                      }
                      disabled={
                        bulkLoading
                      }
                      className="rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98]"
                    >
                      Receive Cash
                    </button>

                    {/* VIEW */}
                    <button
                      onClick={() =>
                        setExpandedPartner(
                          expandedPartner ===
                            partner.partnerId
                            ? null
                            : partner.partnerId
                        )
                      }
                      className="rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 transition active:scale-[0.98]"
                    >
                      {expandedPartner ===
                      partner.partnerId
                        ? "Hide Orders"
                        : "View Orders"}
                    </button>
                  </div>
                </div>
              </div>

              {/* ORDERS */}
              {expandedPartner ===
                partner.partnerId && (
                <div className="border-t border-gray-100 bg-gray-50 p-4">
                  <div className="space-y-3">
                    {partner.rows.map(
                      (row: any) => (
                        <div
                          key={
                            row.transactionId
                          }
                          className="rounded-2xl border border-gray-200 bg-white p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            {/* LEFT */}
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-black">
                                #
                                {
                                  row.orderId
                                }
                              </p>

                              <p className="mt-1 text-xs text-gray-500">
                                {row.order
                                  ?.receiver_address ||
                                  ""}
                              </p>

                              <p className="mt-2 text-[11px] text-gray-400">
                                {row.paymentTime
                                  ? new Date(
                                      row.paymentTime
                                    ).toLocaleString(
                                      "en-IN",
                                      {
                                        day: "2-digit",
                                        month:
                                          "short",
                                        year:
                                          "numeric",
                                        hour:
                                          "2-digit",
                                        minute:
                                          "2-digit",
                                      }
                                    )
                                  : ""}
                              </p>
                            </div>

                            {/* RIGHT */}
                            <div className="flex flex-col items-end gap-2">
                              <p className="text-lg font-bold text-black">
                                ₹
                                {row.amount.toFixed(
                                  2
                                )}
                              </p>

                              <button
                                type="button"
                                onClick={async () => {
                                  await transferCashTransaction(
                                    row.transactionId
                                  );

                                  await handleLoad();
                                }}
                                className="rounded-xl bg-black px-4 py-2 text-xs font-semibold text-white shadow-sm transition active:scale-[0.98]"
                              >
                                Receive
                              </button>
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default EarningsPanel;