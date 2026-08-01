"use client";

import React, { useState, useMemo, useEffect } from "react";
import OrderActionModal from "./OrderActionModal";
import OrderDetailModal from "./OrderDetailModal";
import { OrderData } from "../../services/orderService";
import { UserProfile } from "../../services/userService";

interface OrderListProps {
  orders: OrderData[];
  loading: boolean;
  error: string | null;
  users: UserProfile[];
  searchQuery?: string;
  isDark?: boolean;
}

const parseLocalDate = (dateStr: string) => {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const OrderList: React.FC<OrderListProps> = ({
  orders: initialOrders,
  loading,
  error,
  users,
  searchQuery,
  isDark = false,
}) => {
  const [orders, setOrders] = useState<OrderData[]>(initialOrders);
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<OrderData | null>(null);
  const [actionType, setActionType] = useState<"assign" | "status">("assign");
  const [sortKey, setSortKey] = useState<
    | "id"
    | "sender_name"
    | "status"
    | "deliveryPartner"
    | "amount"
    | "created_at"
  >("created_at");

  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  // Date Filters State
  const [fromDate, setFromDate] = useState<string>("");
  const [toDate, setToDate] = useState<string>("");
  const [inputFromDate, setInputFromDate] = useState<string>("");
  const [inputToDate, setInputToDate] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("all");

  useEffect(() => {
    setOrders(initialOrders);
  }, [initialOrders]);

  const handleAssignClick = (order: OrderData) => {
    setSelectedOrder(order);
    setActionType("assign");
    setIsActionModalOpen(true);
  };

  const handleChangeStatusClick = (order: OrderData) => {
    setSelectedOrder(order);
    setActionType("status");
    setIsActionModalOpen(true);
  };

  const handleViewClick = (order: OrderData) => {
    setSelectedOrder(order);
    setIsDetailModalOpen(true);
  };

  const handleActionModalClose = () => {
    setIsActionModalOpen(false);
    setSelectedOrder(null);
  };

  const handleDetailModalClose = () => {
    setIsDetailModalOpen(false);
    setSelectedOrder(null);
  };

  const handleConfirmAction = (orderId: string, value: string) => {
    setOrders((prevOrders: OrderData[]) =>
      prevOrders.map((order: OrderData) => {
        if (order.id === orderId) {
          if (actionType === "assign") {
            return {
              ...order,
              deliveryPartner: value,
            };
          } else if (actionType === "status") {
            return {
              ...order,
              status: value as OrderData["status"],
            };
          }
        }
        return order;
      }),
    );
  };

  // Base list filtered ONLY by search and dates (to count statuses correctly)
  const baseFilteredOrders = useMemo(() => {
    let result = orders;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((order) => {
        return (
          order.id.toLowerCase().includes(q) ||
          order.sender_name.toLowerCase().includes(q) ||
          (order.deliveryPartner || "").toLowerCase().includes(q)
        );
      });
    }

    if (fromDate) {
      const fromStart = parseLocalDate(fromDate);
      fromStart.setHours(0, 0, 0, 0);
      result = result.filter((order) => {
        const orderDate = new Date(order.created_at || "");
        return !isNaN(orderDate.getTime()) && orderDate >= fromStart;
      });
    }

    if (toDate) {
      const toEnd = parseLocalDate(toDate);
      toEnd.setHours(23, 59, 59, 999);
      result = result.filter((order) => {
        const orderDate = new Date(order.created_at || "");
        return !isNaN(orderDate.getTime()) && orderDate <= toEnd;
      });
    }

    return result;
  }, [orders, searchQuery, fromDate, toDate]);

  // Status Filter count
  const statusCounts = useMemo(() => {
    return {
      all: baseFilteredOrders.length,
      yetToPickUp: baseFilteredOrders.filter((o) => o.status === "yetToPickUp")
        .length,
      pickedUp: baseFilteredOrders.filter((o) => o.status === "pickedUp")
        .length,
      delivered: baseFilteredOrders.filter((o) => o.status === "delivered")
        .length,
      cancelled: baseFilteredOrders.filter((o) => o.status === "cancelled")
        .length,
    };
  }, [baseFilteredOrders]);

  // Apply final status filter
  const filteredOrders = useMemo(() => {
    if (statusFilter === "all") {
      return baseFilteredOrders;
    }
    return baseFilteredOrders.filter((order) => order.status === statusFilter);
  }, [baseFilteredOrders, statusFilter]);

  const sortedOrders = useMemo(() => {
    const data = [...filteredOrders];

    data.sort((a, b) => {
      const dir = sortDirection === "asc" ? 1 : -1;

      if (sortKey === "created_at") {
        const left = new Date(a.created_at || 0).getTime();
        const right = new Date(b.created_at || 0).getTime();
        return left === right ? 0 : left > right ? dir : -dir;
      }

      if (sortKey === "amount") {
        const left = Number(a.amount) || 0;
        const right = Number(b.amount) || 0;
        return left === right ? 0 : left > right ? dir : -dir;
      }

      const left = (
        sortKey === "deliveryPartner"
          ? a.deliveryPartner || ""
          : sortKey === "status"
            ? a.status || ""
            : sortKey === "sender_name"
              ? a.sender_name
              : a.id
      )
        .toString()
        .toLowerCase();

      const right = (
        sortKey === "deliveryPartner"
          ? b.deliveryPartner || ""
          : sortKey === "status"
            ? b.status || ""
            : sortKey === "sender_name"
              ? b.sender_name
              : b.id
      )
        .toString()
        .toLowerCase();

      if (left === right) return 0;
      return left > right ? dir : -dir;
    });

    return data;
  }, [filteredOrders, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(sortedOrders.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedOrders = useMemo(
    () =>
      sortedOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize),
    [sortedOrders, currentPage],
  );

  const handleSortChange = (key: typeof sortKey) => {
    setPage(1);
    if (sortKey === key) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const handleLoadClick = () => {
    setFromDate(inputFromDate);
    setToDate(inputToDate);
    setPage(1);
  };

  const clearDateFilters = () => {
    setInputFromDate("");
    setInputToDate("");
    setFromDate("");
    setToDate("");
    setPage(1);
  };

  if (loading) {
    return <div className="py-8 text-center">Loading orders...</div>;
  }

  if (error) {
    return <div className="py-8 text-center text-red-600">Error: {error}</div>;
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";
      case "pickedUp":
        return "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20";
      case "yetToPickUp":
        return "bg-amber-500/10 text-amber-400 border border-amber-500/20";
      case "cancelled":
        return "bg-rose-500/10 text-rose-400 border border-rose-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border border-slate-500/20";
    }
  };

  return (
    <div
      className={`overflow-hidden rounded-3xl border shadow-lg ${
        isDark
          ? "border-slate-800 bg-slate-900/50 text-white"
          : "border-slate-200 bg-white text-slate-800"
      }`}
    >
      {/* 1. DATE & STATUS FILTER HEADER */}
      <div
        className={`flex flex-col gap-4 border-b p-5 ${isDark ? "border-slate-800/80 bg-slate-900/40" : "border-slate-100 bg-slate-50/50"}`}
      >
        {/* Row 1: Date Picker Inputs */}
        <div className="flex flex-col justify-between gap-4 xl:flex-row xl:items-center">
          <div>
            <h2 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
              Orders
            </h2>
          </div>

          {/* Manual Date Inputs */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">
                From:
              </span>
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
                onChange={(e) => {
                  setInputFromDate(e.target.value);
                }}
                className={`focus:border-indigo-550 cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold outline-none ${
                  isDark
                    ? "border-slate-800 bg-slate-950 text-white focus:ring-1 focus:ring-indigo-500"
                    : "border-gray-200 bg-white text-slate-800 focus:ring-1 focus:ring-indigo-500"
                }`}
              />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-400">To:</span>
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
                onChange={(e) => {
                  setInputToDate(e.target.value);
                }}
                className={`focus:border-indigo-550 cursor-pointer rounded-xl border px-3 py-1.5 text-xs font-bold outline-none ${
                  isDark
                    ? "border-slate-800 bg-slate-950 text-white focus:ring-1 focus:ring-indigo-500"
                    : "border-gray-200 bg-white text-slate-800 focus:ring-1 focus:ring-indigo-500"
                }`}
              />
            </div>

            <button
              type="button"
              onClick={handleLoadClick}
              className="rounded-xl bg-indigo-600 px-4 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98]"
            >
              Load
            </button>

            {(fromDate || toDate || inputFromDate || inputToDate) && (
              <button
                type="button"
                onClick={clearDateFilters}
                className="px-1 text-xs font-bold text-rose-500 hover:underline"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Status tabs */}
        <div className="flex flex-wrap items-center gap-2 border-t border-dashed border-slate-800/30 pt-3">
          <span className="mr-2 text-xs font-semibold text-slate-400">
            Status:
          </span>
          {[
            { key: "all", label: "All Orders", count: statusCounts.all },
            {
              key: "yetToPickUp",
              label: "Yet to Pick Up",
              count: statusCounts.yetToPickUp,
            },
            {
              key: "pickedUp",
              label: "Picked Up",
              count: statusCounts.pickedUp,
            },
            {
              key: "delivered",
              label: "Delivered",
              count: statusCounts.delivered,
            },
            {
              key: "cancelled",
              label: "Cancelled",
              count: statusCounts.cancelled,
            },
          ].map((tab) => {
            const active = statusFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setStatusFilter(tab.key);
                  setPage(1);
                }}
                className={`flex items-center gap-2 rounded-xl border px-3.5 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? "border-slate-800 bg-slate-950 text-white shadow-md dark:border-white dark:bg-white dark:text-slate-950"
                    : isDark
                      ? "border-slate-800/80 bg-slate-900 text-slate-400 hover:border-slate-700 hover:text-slate-200"
                      : "border-gray-200 bg-white text-slate-600 hover:bg-gray-50"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[9px] ${
                    active
                      ? isDark
                        ? "bg-slate-800 text-white"
                        : "bg-gray-100 text-slate-900"
                      : isDark
                        ? "bg-slate-950 text-slate-500"
                        : "bg-gray-100 text-slate-400"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. STATS & HEADLINE OVERVIEW */}
      <div className="flex flex-col gap-3 border-b border-slate-800/10 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-bold">Filtered Order Invoices</h3>
          <p className="mt-0.5 text-xs text-slate-400">
            {filteredOrders.length} order
            {filteredOrders.length === 1 ? "" : "s"} found for the active scope
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div
            className={`flex flex-col rounded-xl border px-3 py-2 text-xs ${
              isDark
                ? "border-slate-800/60 bg-slate-950/40"
                : "border-gray-100 bg-slate-50"
            }`}
          >
            <span className="text-sm font-bold uppercase">Total Revenue</span>
            <span className="mt-0.5 text-[16px] font-bold text-emerald-400">
              ₹
              {filteredOrders
                .reduce((acc, row) => acc + Number(row.amount || 0), 0)
                .toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </span>
          </div>
        </div>
      </div>

      {/* 3. MOBILE LIST VIEW */}
      <div className="block md:hidden">
        <div
          className={`divide-y ${isDark ? "divide-slate-800/60" : "divide-gray-100"}`}
        >
          {paginatedOrders.map((row) => (
            <div key={row.id} className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-sm font-bold">#{row.id}</p>
                  <p className="mt-0.5 text-[10px] text-slate-400">
                    {new Date(row?.created_at || "").toLocaleString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>
                  <p className="mt-2 text-xs font-semibold">
                    {row.sender_name}
                  </p>
                  <p className="text-xs text-slate-500">
                    Partner: {row.deliveryPartner || "Unassigned"}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-base font-extrabold text-indigo-400">
                    ₹{Number(row.amount || 0).toFixed(2)}
                  </p>
                  <span
                    className={`mt-2 inline-flex rounded-full px-2.5 py-0.5 text-[9px] font-bold ${getStatusBadge(row.status)}`}
                  >
                    {row.status}
                  </span>
                </div>
              </div>

              {/* Mobile addresses preview */}
              <div
                className={`space-y-1 rounded-xl p-2.5 text-[10px] ${isDark ? "bg-slate-950/50" : "bg-gray-50"}`}
              >
                <p className="truncate text-slate-400">
                  <span className="mr-1 font-bold text-slate-500">From:</span>
                  {row.sender_address}
                </p>
                <p className="truncate text-slate-400">
                  <span className="mr-1 font-bold text-slate-500">To:</span>
                  {row.receiver_address}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleViewClick(row)}
                  className={`flex-1 rounded-xl border py-2 text-xs font-bold transition ${
                    isDark
                      ? "border-slate-700 bg-slate-800 text-slate-200"
                      : "border-gray-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  Details
                </button>
                {!row.deliveryPartnerID && (
                  <button
                    type="button"
                    onClick={() => handleAssignClick(row)}
                    className="flex-1 rounded-xl bg-indigo-500 py-2 text-xs font-bold text-white transition hover:bg-indigo-600"
                  >
                    Assign
                  </button>
                )}
              </div>
            </div>
          ))}

          {paginatedOrders.length === 0 && (
            <div className="p-10 text-center">
              <p className="text-xs text-slate-500 italic">No orders found.</p>
            </div>
          )}
        </div>
      </div>

      {/* 4. DESKTOP VIEW */}
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full border-collapse">
          <thead>
            <tr
              className={`border-b text-left text-[10px] font-bold tracking-wider text-slate-400 uppercase ${
                isDark
                  ? "border-slate-800 bg-slate-900/60"
                  : "border-slate-100 bg-slate-50"
              }`}
            >
              <th
                className="cursor-pointer px-5 py-4 font-semibold"
                onClick={() => handleSortChange("id")}
              >
                <span className="flex items-center gap-1.5">
                  Order ID
                  {sortKey === "id" && (sortDirection === "asc" ? "▲" : "▼")}
                </span>
              </th>
              <th
                className="cursor-pointer px-5 py-4 font-semibold"
                onClick={() => handleSortChange("created_at")}
              >
                <span className="flex items-center gap-1.5">
                  Date
                  {sortKey === "created_at" &&
                    (sortDirection === "asc" ? "▲" : "▼")}
                </span>
              </th>
              <th
                className="cursor-pointer px-5 py-4 font-semibold"
                onClick={() => handleSortChange("sender_name")}
              >
                <span className="flex items-center gap-1.5">
                  Customer
                  {sortKey === "sender_name" &&
                    (sortDirection === "asc" ? "▲" : "▼")}
                </span>
              </th>
              <th
                className="cursor-pointer px-5 py-4 font-semibold"
                onClick={() => handleSortChange("status")}
              >
                <span className="flex items-center gap-1.5">
                  Status
                  {sortKey === "status" &&
                    (sortDirection === "asc" ? "▲" : "▼")}
                </span>
              </th>
              <th className="px-5 py-4 font-semibold">Pickup</th>
              <th className="px-5 py-4 font-semibold">Delivery</th>
              <th
                className="cursor-pointer px-5 py-4 text-right font-semibold"
                onClick={() => handleSortChange("amount")}
              >
                <span className="flex items-center justify-end gap-1.5">
                  Amount
                  {sortKey === "amount" &&
                    (sortDirection === "asc" ? "▲" : "▼")}
                </span>
              </th>
              <th className="px-5 py-4 text-right font-semibold">Actions</th>
            </tr>
          </thead>

          <tbody
            className={`divide-y text-xs ${isDark ? "divide-slate-850" : "divide-gray-100"}`}
          >
            {paginatedOrders.map((row) => {
              const pickupStatus = row.orderstatus?.find((s: any) =>
                ["inTransit", "pickedUp"].includes(s.status),
              );
              const deliveryStatus = row.orderstatus?.find(
                (s: any) => s.status === "delivered",
              );
              const pickupTime = pickupStatus?.created_at;
              const deliveryTime = deliveryStatus?.created_at;
              console.log(row);
              return (
                <tr
                  key={row.id}
                  className={`transition-colors duration-150 ${
                    isDark ? "hover:bg-slate-800/30" : "hover:bg-slate-50/50"
                  }`}
                >
                  {/* Order ID */}
                  <td className="px-5 py-4 align-top font-mono font-bold">
                    <span className="text-sm font-bold">#{row.id}</span>
                  </td>

                  {/* Date */}
                  <td className="px-5 py-4 align-top whitespace-nowrap">
                    <span
                      className={`rounded-lg px-2.5 py-1 font-bold ${
                        isDark
                          ? "bg-slate-950 text-slate-400"
                          : "bg-gray-100 text-slate-700"
                      }`}
                    >
                      {new Date(row?.created_at || "").toLocaleString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </td>

                  {/* Customer */}
                  <td className="px-5 py-4 align-top">
                    <p className="text-sm font-bold">{row.sender_name}</p>
                    <p className="mt-0.5 text-[10px] text-slate-500">
                      {row.sender_phone}
                    </p>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-4 align-top">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase ${getStatusBadge(row.status)}`}
                    >
                      {row.status}
                    </span>
                  </td>

                  {/* Pickup Details */}
                  <td className="px-5 py-4 align-top">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-slate-800 text-[8px] font-bold text-white">
                          P
                        </span>
                        <span className="max-w-[120px] truncate text-[11px] font-bold">
                          {row.pickupPartner || "-"}
                        </span>
                      </div>
                      <p className="text-[9px] text-slate-500">
                        Zone: {row.pickupZoneId || "-"}
                      </p>
                      {pickupTime && (
                        <p className="text-[9px] text-slate-400">
                          {new Date(pickupTime).toLocaleString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      )}
                    </div>
                  </td>

                  {/* Delivery Details */}
                  <td className="px-5 py-4 align-top">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-1.5">
                        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500 text-[8px] font-bold text-white">
                          D
                        </span>
                        <span className="max-w-[120px] truncate text-[11px] font-bold">
                          {row.deliveryPartner || "-"}
                        </span>
                      </div>
                      <p className="text-[9px] text-slate-500">
                        Zone: {row.deliveryZoneId || "-"}
                      </p>
                      {deliveryTime && (
                        <p className="text-[9px] text-slate-400">
                          {new Date(deliveryTime).toLocaleString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      )}
                    </div>
                  </td>

                  {/* Amount */}
                  <td className="px-5 py-4 text-right align-top whitespace-nowrap">
                    <p className="text-sm font-extrabold text-indigo-400">
                      ₹{Number(row.amount || 0).toFixed(2)}
                    </p>
                    <p className="mt-0.5 text-[9px] font-bold text-slate-500">
                      {row.cash_payment_type}
                    </p>
                  </td>

                  {/* Actions */}
                  <td className="px-5 py-4 text-right align-top">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleViewClick(row)}
                        className={`rounded-xl border px-3 py-1.5 text-[11px] font-bold transition-all ${
                          isDark
                            ? "border-slate-700 bg-slate-800 text-slate-200 hover:bg-slate-700"
                            : "border-gray-250 bg-white text-slate-700 hover:bg-gray-50"
                        }`}
                      >
                        Details
                      </button>

                      {!row.deliveryPartnerID && (
                        <button
                          type="button"
                          onClick={() => handleAssignClick(row)}
                          className="rounded-xl bg-indigo-500 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm transition-all hover:bg-indigo-600"
                        >
                          Assign
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}

            {paginatedOrders.length === 0 && (
              <tr>
                <td
                  colSpan={8}
                  className="px-5 py-16 text-center text-slate-500 italic"
                >
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* 5. PAGINATION FOOTER */}
      <div
        className={`border-t p-4 ${isDark ? "border-slate-800/80 bg-slate-900/20" : "border-slate-100 bg-slate-50/20"}`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-semibold text-slate-400">
            Showing Page {currentPage} of {totalPages}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className={`rounded-xl border px-4 py-2 text-xs font-bold transition-all active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 ${
                isDark
                  ? "border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
                  : "border-gray-250 bg-white text-slate-700 hover:bg-slate-50"
              }`}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              Prev
            </button>

            <button
              type="button"
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-all active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 ${
                isDark
                  ? "bg-slate-100 text-slate-950 hover:bg-white"
                  : "bg-black text-white hover:opacity-95"
              }`}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* MODALS */}
      <OrderActionModal
        isOpen={isActionModalOpen}
        onClose={handleActionModalClose}
        order={selectedOrder}
        actionType={actionType}
        onConfirm={handleConfirmAction}
        users={users}
      />

      <OrderDetailModal
        isOpen={isDetailModalOpen}
        onClose={handleDetailModalClose}
        order={selectedOrder}
      />
    </div>
  );
};

export default OrderList;
