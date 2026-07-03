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

  const filteredOrders = useMemo(() => {
    if (!searchQuery) {
      return orders;
    }
    const q = searchQuery.toLowerCase();
    return orders.filter((order) => {
      return (
        order.id.toLowerCase().includes(q) ||
        order.sender_name.toLowerCase().includes(q) ||
        (order.deliveryPartner || "").toLowerCase().includes(q)
      );
    });
  }, [orders, searchQuery]);

  const sortedOrders = useMemo(() => {
    const data = [...filteredOrders];
    data.sort((a, b) => {
      const dir = sortDirection === "asc" ? 1 : -1;

      // DATE SORT
      if (sortKey === "created_at") {
        const left = new Date(a.created_at || 0).getTime();
        const right = new Date(b.created_at || 0).getTime();
        return left === right ? 0 : left > right ? dir : -dir;
      }

      // AMOUNT SORT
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

  if (loading) {
    return (
      <div className={`py-12 text-center text-sm font-semibold transition ${isDark ? "text-slate-400" : "text-slate-550"}`}>
        Loading orders...
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-12 text-center text-sm font-bold text-red-500">
        Error: {error}
      </div>
    );
  }

  return (
    <div className={
      isDark
        ? "overflow-hidden rounded-3xl border border-slate-900 bg-slate-900/30 backdrop-blur-md shadow-2xl transition"
        : "overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition"
    }>
      {/* HEADER */}
      <div className={`border-b p-5 ${isDark ? "border-slate-900" : "border-slate-100"}`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className={`text-lg font-bold tracking-tight ${isDark ? "text-white" : "text-black"}`}>Orders</h2>
            <p className="mt-1 text-xs font-semibold text-slate-400">
              {filteredOrders.length} order{filteredOrders.length === 1 ? "" : "s"} found
            </p>
          </div>

          {/* QUICK STATS */}
          <div className="flex items-center gap-2.5 overflow-x-auto">
            <div className={`rounded-2xl px-4 py-2 border ${
              isDark
                ? "bg-slate-950/40 border-slate-900 text-slate-300"
                : "bg-blue-50/50 border-blue-100/30 text-blue-700"
            }`}>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-75">Total</p>
              <p className={`text-sm font-extrabold mt-0.5 ${isDark ? "text-white" : "text-blue-900"}`}>
                {filteredOrders.length}
              </p>
            </div>

            <div className={`rounded-2xl px-4 py-2 border ${
              isDark
                ? "bg-emerald-950/20 border-emerald-950/30 text-emerald-400"
                : "bg-emerald-50/50 border-emerald-100/30 text-emerald-700"
            }`}>
              <p className="text-[10px] font-bold uppercase tracking-wider opacity-80">Amount</p>
              <p className={`text-sm font-extrabold mt-0.5 ${isDark ? "text-emerald-400" : "text-emerald-900"}`}>
                ₹
                {filteredOrders
                  .reduce((acc, row) => acc + Number(row.amount || 0), 0)
                  .toLocaleString("en-IN", { maximumFractionDigits: 0 })}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE VIEW */}
      <div className="block md:hidden">
        <div className={`divide-y ${isDark ? "divide-slate-900" : "divide-slate-100"}`}>
          {paginatedOrders.map((row) => (
            <div key={row.id} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className={`truncate text-sm font-mono font-bold ${isDark ? "text-slate-200" : "text-black"}`}>
                    #{row.id}
                  </p>
                  <p className={`mt-1 text-sm font-semibold ${isDark ? "text-slate-350" : "text-slate-700"}`}>
                    {row.sender_name}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    {row.deliveryPartner || "Unassigned"}
                  </p>
                </div>

                <div className="flex flex-col items-end">
                  <p className={`text-lg font-bold ${isDark ? "text-white" : "text-black"}`}>
                    ₹{Number(row.amount || 0).toFixed(2)}
                  </p>
                  <span className={`mt-1.5 inline-flex rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider ${
                    row.status === "delivered"
                      ? isDark
                        ? "bg-emerald-950/40 text-emerald-400 border border-emerald-900/30"
                        : "bg-emerald-50 text-emerald-700"
                      : row.status === "cancelled"
                        ? isDark
                          ? "bg-red-950/40 text-red-400 border border-red-900/30"
                          : "bg-red-50 text-red-700"
                        : isDark
                          ? "bg-blue-950/40 text-blue-400 border border-blue-900/30"
                          : "bg-blue-50 text-blue-700"
                  }`}>
                    {row.status}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2">
                <button
                  onClick={() => handleViewClick(row)}
                  className={`flex-1 rounded-2xl py-2.5 text-xs font-bold transition active:scale-[0.98] ${
                    isDark ? "bg-slate-800 text-slate-200 hover:bg-slate-700" : "bg-slate-900 text-white hover:bg-black"
                  }`}
                >
                  View
                </button>

                {!row.deliveryPartnerID && (
                  <button
                    onClick={() => handleAssignClick(row)}
                    className="flex-1 rounded-2xl bg-emerald-600 hover:bg-emerald-500 py-2.5 text-xs font-bold text-white transition active:scale-[0.98]"
                  >
                    Assign
                  </button>
                )}
              </div>
            </div>
          ))}

          {!paginatedOrders.length && (
            <div className="p-10 text-center">
              <p className="text-sm text-slate-400">No orders to display</p>
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full">
          <thead className={`border-b ${isDark ? "bg-slate-950/40 border-slate-900 text-slate-400" : "bg-slate-50 border-slate-100 text-slate-500"}`}>
            <tr className="text-left text-xs font-semibold tracking-wide uppercase">
              <th
                className="cursor-pointer px-5 py-4.5"
                onClick={() => handleSortChange("id")}
              >
                <span className="inline-flex items-center gap-1.5">
                  Order ID
                  {sortKey === "id" && (sortDirection === "asc" ? "▲" : "▼")}
                </span>
              </th>

              <th
                className="cursor-pointer px-5 py-4.5"
                onClick={() => handleSortChange("created_at")}
              >
                <span className="inline-flex items-center gap-1.5">
                  Date
                  {sortKey === "created_at" &&
                    (sortDirection === "asc" ? "▲" : "▼")}
                </span>
              </th>

              <th
                className="cursor-pointer px-5 py-4.5"
                onClick={() => handleSortChange("sender_name")}
              >
                <span className="inline-flex items-center gap-1.5">
                  Customer
                  {sortKey === "sender_name" &&
                    (sortDirection === "asc" ? "▲" : "▼")}
                </span>
              </th>

              <th
                className="cursor-pointer px-5 py-4.5"
                onClick={() => handleSortChange("status")}
              >
                <span className="inline-flex items-center gap-1.5">
                  Status
                  {sortKey === "status" &&
                    (sortDirection === "asc" ? "▲" : "▼")}
                </span>
              </th>

              <th className="px-5 py-4.5">Pickup Details</th>

              <th className="px-5 py-4.5">Delivery Details</th>

              <th
                className="cursor-pointer px-5 py-4.5 text-right"
                onClick={() => handleSortChange("amount")}
              >
                <span className="inline-flex items-center gap-1.5">
                  Amount
                  {sortKey === "amount" &&
                    (sortDirection === "asc" ? "▲" : "▼")}
                </span>
              </th>

              <th className="px-5 py-4.5 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className={`divide-y text-sm ${isDark ? "divide-slate-900" : "divide-slate-100"}`}>
            {paginatedOrders.map((row) => {
              const pickupStatus = row.orderstatus?.find((s: any) =>
                ["inTransit", "pickedUp"].includes(s.status),
              );
              const deliveryStatus = row.orderstatus?.find(
                (s: any) => s.status === "delivered",
              );
              const pickupTime = pickupStatus?.created_at;
              const deliveryTime = deliveryStatus?.created_at;

              return (
                <tr
                  key={row.id}
                  className={`transition-all duration-200 ${
                    isDark
                      ? "hover:bg-slate-800/10"
                      : "hover:bg-slate-50/50"
                  }`}
                >
                  {/* ORDER ID */}
                  <td className="px-5 py-5 align-top">
                    <div>
                      <p className={`font-mono text-sm font-bold ${isDark ? "text-slate-205 text-slate-200" : "text-black"}`}>
                        #{row.id}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {new Date(row?.created_at || new Date()).toLocaleString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          },
                        )}
                      </p>
                    </div>
                  </td>

                  {/* DATE */}
                  <td className="px-5 py-5 align-top">
                    <div className={`inline-flex rounded-2xl px-3 py-1.5 text-xs font-bold border ${
                      isDark
                        ? "bg-slate-900/50 border-slate-900 text-slate-300"
                        : "bg-slate-50 border-slate-100 text-slate-600"
                    }`}>
                      {new Date(row?.created_at || new Date()).toLocaleString(
                        "en-IN",
                        {
                          day: "2-digit",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        },
                      )}
                    </div>
                  </td>

                  {/* CUSTOMER */}
                  <td className="px-5 py-5 align-top">
                    <div className="min-w-[170px]">
                      <p className={`text-sm font-bold ${isDark ? "text-slate-100" : "text-black"}`}>
                        {row.sender_name}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {row.sender_phone}
                      </p>
                    </div>
                  </td>

                  {/* STATUS */}
                  <td className="px-5 py-5 align-top">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider border ${
                        row.status === "delivered"
                          ? isDark
                            ? "bg-emerald-950/40 border-emerald-900/30 text-emerald-400"
                            : "bg-emerald-50 border-emerald-100/50 text-emerald-700"
                          : row.status === "cancelled"
                            ? isDark
                              ? "bg-red-950/40 border-red-900/30 text-red-400"
                              : "bg-red-50 border-red-100/50 text-red-700"
                            : isDark
                              ? "bg-blue-950/40 border-blue-900/30 text-blue-400"
                              : "bg-blue-50 border-blue-100/50 text-blue-700"
                      } `}
                    >
                      {row.status}
                    </span>
                  </td>

                  {/* PICKUP */}
                  <td className="px-5 py-4 align-top">
                    <div className="flex min-w-[210px] flex-col gap-2">
                      {/* PARTNER */}
                      <div className={`inline-flex items-center gap-2 rounded-2xl px-3 py-1.5 border ${
                        isDark
                          ? "bg-slate-950/40 border-slate-900 text-slate-250 text-slate-300"
                          : "bg-slate-50 border-slate-100 text-slate-700"
                      }`}>
                        <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[9px] font-bold text-white uppercase">
                          P
                        </span>
                        <p className="truncate text-xs font-semibold">
                          {row.pickupPartner || "-"}
                        </p>
                      </div>

                      {/* TIME */}
                      <div className={`inline-flex items-center gap-2 rounded-2xl px-3 py-1.5 border ${
                        isDark
                          ? "bg-slate-950/40 border-slate-900 text-slate-400"
                          : "bg-slate-50 border-slate-100 text-slate-600"
                      }`}>
                        <span className="text-[9px] font-extrabold opacity-60">TIME</span>
                        <p className="text-xs font-medium">
                          {pickupTime
                            ? new Date(pickupTime).toLocaleString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "-"}
                        </p>
                      </div>

                      {/* ZONE */}
                      <div className={`inline-flex items-center gap-2 rounded-2xl px-3 py-1.5 border ${
                        isDark
                          ? "bg-slate-950/40 border-slate-900 text-slate-400"
                          : "bg-slate-50 border-slate-100 text-slate-600"
                      }`}>
                        <span className="text-[9px] font-extrabold opacity-60">ZONE</span>
                        <p className="text-xs font-medium">
                          {row.pickupZoneId || "-"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* DELIVERY */}
                  <td className="px-5 py-4 align-top">
                    <div className="flex min-w-[210px] flex-col gap-2">
                      {/* PARTNER */}
                      <div className={`inline-flex items-center gap-2 rounded-2xl px-3 py-1.5 border ${
                        isDark
                          ? "bg-slate-950/40 border-slate-900 text-slate-300"
                          : "bg-blue-50/30 border-blue-100/50 text-slate-700"
                      }`}>
                        <span className="rounded bg-blue-600 px-1.5 py-0.5 text-[9px] font-bold text-white uppercase">
                          D
                        </span>
                        <p className="truncate text-xs font-semibold">
                          {row.deliveryPartner || "-"}
                        </p>
                      </div>

                      {/* TIME */}
                      <div className={`inline-flex items-center gap-2 rounded-2xl px-3 py-1.5 border ${
                        isDark
                          ? "bg-slate-950/40 border-slate-900 text-slate-400"
                          : "bg-blue-50/30 border-blue-100/50 text-slate-600"
                      }`}>
                        <span className="text-[9px] font-extrabold opacity-60">TIME</span>
                        <p className="text-xs font-medium">
                          {deliveryTime
                            ? new Date(deliveryTime).toLocaleString("en-IN", {
                                day: "2-digit",
                                month: "short",
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "-"}
                        </p>
                      </div>

                      {/* ZONE */}
                      <div className={`inline-flex items-center gap-2 rounded-2xl px-3 py-1.5 border ${
                        isDark
                          ? "bg-slate-950/40 border-slate-900 text-slate-400"
                          : "bg-blue-50/30 border-blue-100/50 text-slate-600"
                      }`}>
                        <span className="text-[9px] font-extrabold opacity-60">ZONE</span>
                        <p className="text-xs font-medium">
                          {row.deliveryZoneId || "-"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* AMOUNT */}
                  <td className="px-5 py-5 text-right align-top">
                    <div>
                      <p className={`text-base font-extrabold ${isDark ? "text-slate-100" : "text-black"}`}>
                        ₹{Number(row.amount || 0).toFixed(2)}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {row.payment_method}
                      </p>
                    </div>
                  </td>

                  {/* ACTIONS */}
                  <td className="px-5 py-5 align-top">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleViewClick(row)}
                        className={`rounded-2xl px-4 py-2.5 text-xs font-bold transition-all duration-200 active:scale-[0.98] ${
                          isDark
                            ? "bg-slate-800 hover:bg-slate-700 text-slate-200"
                            : "bg-slate-900 hover:bg-black text-white"
                        }`}
                      >
                        View
                      </button>

                      {!row.deliveryPartnerID && (
                        <button
                          onClick={() => handleAssignClick(row)}
                          className="rounded-2xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-xs font-bold text-white transition-all duration-200 active:scale-[0.98]"
                        >
                          Assign
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}

            {!paginatedOrders.length && (
              <tr>
                <td colSpan={8} className="px-5 py-16 text-center">
                  <p className="text-sm text-slate-400">No orders to display</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className={`border-t p-4 ${isDark ? "border-slate-900 bg-slate-950/20" : "border-slate-100 bg-slate-50/30"}`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs font-bold text-slate-400">
            Page {currentPage} of {totalPages}
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              className={`rounded-2xl border px-4 py-2.5 text-xs font-bold transition active:scale-[0.98] disabled:opacity-40 ${
                isDark
                  ? "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              Prev
            </button>

            <button
              type="button"
              className={`rounded-2xl px-4 py-2.5 text-xs font-bold text-white transition active:scale-[0.98] disabled:opacity-40 ${
                isDark ? "bg-slate-800 hover:bg-slate-700 border border-slate-700" : "bg-black hover:opacity-90"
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
        isDark={isDark}
      />

      <OrderDetailModal
        isOpen={isDetailModalOpen}
        onClose={handleDetailModalClose}
        order={selectedOrder}
        isDark={isDark}
      />
    </div>
  );
};

export default OrderList;
