"use client";

import React, {
  useState,
  useMemo,
  useEffect,
} from "react";

import OrderActionModal from "./OrderActionModal";
import OrderDetailModal from "./OrderDetailModal";

import {
  OrderData,
} from "../../services/orderService";

import {
  UserProfile,
} from "../../services/userService";

interface OrderListProps {
  orders: OrderData[];
  loading: boolean;
  error: string | null;
  users: UserProfile[];
  searchQuery?: string;
}

const OrderList: React.FC<
  OrderListProps
> = ({
  orders: initialOrders,
  loading,
  error,
  users,
  searchQuery,
}) => {
  const [orders, setOrders] =
    useState<OrderData[]>(
      initialOrders
    );

  const [
    isActionModalOpen,
    setIsActionModalOpen,
  ] = useState(false);

  const [
    isDetailModalOpen,
    setIsDetailModalOpen,
  ] = useState(false);

  const [
    selectedOrder,
    setSelectedOrder,
  ] =
    useState<OrderData | null>(
      null
    );

  const [
    actionType,
    setActionType,
  ] = useState<
    "assign" | "status"
  >("assign");

  const [
    sortKey,
    setSortKey,
  ] = useState<
    | "id"
    | "sender_name"
    | "status"
    | "deliveryPartner"
    | "amount"
    | "created_at"
  >("created_at");

  const [
    sortDirection,
    setSortDirection,
  ] = useState<
    "asc" | "desc"
  >("desc");

  const [page, setPage] =
    useState(1);

  const pageSize = 10;

  useEffect(() => {
    setOrders(initialOrders);
  }, [initialOrders]);

  const handleAssignClick = (
    order: OrderData
  ) => {
    setSelectedOrder(order);

    setActionType("assign");

    setIsActionModalOpen(
      true
    );
  };

  const handleChangeStatusClick =
    (order: OrderData) => {
      setSelectedOrder(order);

      setActionType("status");

      setIsActionModalOpen(
        true
      );
    };

  const handleViewClick = (
    order: OrderData
  ) => {
    setSelectedOrder(order);

    setIsDetailModalOpen(
      true
    );
  };

  const handleActionModalClose =
    () => {
      setIsActionModalOpen(
        false
      );

      setSelectedOrder(null);
    };

  const handleDetailModalClose =
    () => {
      setIsDetailModalOpen(
        false
      );

      setSelectedOrder(null);
    };

  const handleConfirmAction = (
    orderId: string,
    value: string
  ) => {
    setOrders(
      (
        prevOrders: OrderData[]
      ) =>
        prevOrders.map(
          (
            order: OrderData
          ) => {
            if (
              order.id === orderId
            ) {
              if (
                actionType ===
                "assign"
              ) {
                return {
                  ...order,

                  deliveryPartner:
                    value,
                };
              } else if (
                actionType ===
                "status"
              ) {
                return {
                  ...order,

                  status:
                    value as OrderData["status"],
                };
              }
            }

            return order;
          }
        )
    );
  };

  const filteredOrders =
    useMemo(() => {
      if (!searchQuery) {
        return orders;
      }

      const q =
        searchQuery.toLowerCase();

      return orders.filter(
        (order) => {
          return (
            order.id
              .toLowerCase()
              .includes(q) ||
            order.sender_name
              .toLowerCase()
              .includes(q) ||
            (
              order.deliveryPartner ||
              ""
            )
              .toLowerCase()
              .includes(q)
          );
        }
      );
    }, [orders, searchQuery]);

  const sortedOrders =
    useMemo(() => {
      const data = [
        ...filteredOrders,
      ];

      data.sort((a, b) => {
        const dir =
          sortDirection ===
          "asc"
            ? 1
            : -1;

        // DATE SORT
        if (
          sortKey ===
          "created_at"
        ) {
          const left =
            new Date(
              a.created_at || 0
            ).getTime();

          const right =
            new Date(
              b.created_at || 0
            ).getTime();

          return left === right
            ? 0
            : left > right
            ? dir
            : -dir;
        }

        // AMOUNT SORT
        if (
          sortKey === "amount"
        ) {
          const left =
            Number(a.amount) ||
            0;

          const right =
            Number(b.amount) ||
            0;

          return left === right
            ? 0
            : left > right
            ? dir
            : -dir;
        }

        const left = (
          sortKey ===
          "deliveryPartner"
            ? a.deliveryPartner ||
              ""
            : sortKey ===
              "status"
            ? a.status || ""
            : sortKey ===
              "sender_name"
            ? a.sender_name
            : a.id
        )
          .toString()
          .toLowerCase();

        const right = (
          sortKey ===
          "deliveryPartner"
            ? b.deliveryPartner ||
              ""
            : sortKey ===
              "status"
            ? b.status || ""
            : sortKey ===
              "sender_name"
            ? b.sender_name
            : b.id
        )
          .toString()
          .toLowerCase();

        if (left === right)
          return 0;

        return left > right
          ? dir
          : -dir;
      });

      return data;
    }, [
      filteredOrders,
      sortKey,
      sortDirection,
    ]);

  const totalPages =
    Math.max(
      1,
      Math.ceil(
        sortedOrders.length /
          pageSize
      )
    );

  const currentPage =
    Math.min(page, totalPages);

  const paginatedOrders =
    useMemo(
      () =>
        sortedOrders.slice(
          (currentPage - 1) *
            pageSize,
          currentPage *
            pageSize
        ),
      [
        sortedOrders,
        currentPage,
      ]
    );

  const handleSortChange = (
    key: typeof sortKey
  ) => {
    setPage(1);

    if (sortKey === key) {
      setSortDirection(
        (prev) =>
          prev === "asc"
            ? "desc"
            : "asc"
      );
    } else {
      setSortKey(key);

      setSortDirection(
        "asc"
      );
    }
  };

  if (loading) {
    return (
      <div className="py-8 text-center">
        Loading orders...
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-8 text-center text-red-600">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

      {/* HEADER */}
      <div className="border-b border-gray-100 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-lg font-bold text-black">
              Orders
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {
                filteredOrders.length
              }{" "}
              result
              {filteredOrders.length ===
              1
                ? ""
                : "s"}{" "}
              found
            </p>
          </div>

          {/* QUICK STATS */}
          <div className="flex items-center gap-2 overflow-x-auto">

            <div className="rounded-2xl bg-blue-50 px-3 py-2">
              <p className="text-[11px] font-semibold text-blue-700">
                Total
              </p>

              <p className="text-sm font-bold text-blue-900">
                {
                  filteredOrders.length
                }
              </p>
            </div>

            <div className="rounded-2xl bg-emerald-50 px-3 py-2">
              <p className="text-[11px] font-semibold text-emerald-700">
                Amount
              </p>

              <p className="text-sm font-bold text-emerald-900">
                ₹
                {filteredOrders
                  .reduce(
                    (
                      acc,
                      row
                    ) =>
                      acc +
                      Number(
                        row.amount ||
                          0
                      ),
                    0
                  )
                  .toFixed(0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE VIEW */}
      <div className="block md:hidden">
        <div className="divide-y divide-gray-100">
          {paginatedOrders.map(
            (row) => (
              <div
                key={row.id}
                className="p-4"
              >
                <div className="flex items-start justify-between gap-3">

                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-black">
                      #{row.id}
                    </p>

                    <p className="mt-1 text-sm text-gray-700">
                      {
                        row.sender_name
                      }
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {row.deliveryPartner ||
                        "Unassigned"}
                    </p>
                  </div>

                  <div className="flex flex-col items-end">
                    <p className="text-lg font-bold text-black">
                      ₹
                      {Number(
                        row.amount || 0
                      ).toFixed(2)}
                    </p>

                    <span className="mt-1 inline-flex rounded-full bg-gray-100 px-2 py-1 text-[10px] font-semibold text-gray-700">
                      {row.status}
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2">

                  <button
                    onClick={() =>
                      handleViewClick(
                        row
                      )
                    }
                    className="flex-1 rounded-2xl bg-black py-2.5 text-sm font-semibold text-white transition active:scale-[0.98]"
                  >
                    View
                  </button>

                  {!row.deliveryPartnerID && (
                    <button
                      onClick={() =>
                        handleAssignClick(
                          row
                        )
                      }
                      className="flex-1 rounded-2xl bg-blue-600 py-2.5 text-sm font-semibold text-white transition active:scale-[0.98]"
                    >
                      Assign
                    </button>
                  )}
                </div>
              </div>
            )
          )}

          {!paginatedOrders.length && (
            <div className="p-10 text-center">
              <p className="text-sm text-gray-400">
                No orders to display
              </p>
            </div>
          )}
        </div>
      </div>

      {/* DESKTOP TABLE */}
      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-full">

          <thead className="border-b border-gray-100 bg-gray-50">
            <tr className="text-left text-xs font-semibold uppercase tracking-wide text-gray-500">

              <th
                className="cursor-pointer px-5 py-4"
                onClick={() =>
                  handleSortChange(
                    "id"
                  )
                }
              >
                <span className="inline-flex items-center gap-1">
                  Order ID
                  {sortKey ===
                    "id" &&
                    (sortDirection ===
                    "asc"
                      ? "▲"
                      : "▼")}
                </span>
              </th>

              <th
                className="cursor-pointer px-5 py-4"
                onClick={() =>
                  handleSortChange(
                    "created_at"
                  )
                }
              >
                <span className="inline-flex items-center gap-1">
                  Date
                  {sortKey ===
                    "created_at" &&
                    (sortDirection ===
                    "asc"
                      ? "▲"
                      : "▼")}
                </span>
              </th>

              <th
                className="cursor-pointer px-5 py-4"
                onClick={() =>
                  handleSortChange(
                    "sender_name"
                  )
                }
              >
                <span className="inline-flex items-center gap-1">
                  Customer
                  {sortKey ===
                    "sender_name" &&
                    (sortDirection ===
                    "asc"
                      ? "▲"
                      : "▼")}
                </span>
              </th>

              <th
                className="cursor-pointer px-5 py-4"
                onClick={() =>
                  handleSortChange(
                    "status"
                  )
                }
              >
                <span className="inline-flex items-center gap-1">
                  Status
                  {sortKey ===
                    "status" &&
                    (sortDirection ===
                    "asc"
                      ? "▲"
                      : "▼")}
                </span>
              </th>

              <th className="px-5 py-4">
                Pickup Details
              </th>

              <th className="px-5 py-4">
                Delivery Details
              </th>

              <th
                className="cursor-pointer px-5 py-4 text-right"
                onClick={() =>
                  handleSortChange(
                    "amount"
                  )
                }
              >
                <span className="inline-flex items-center gap-1">
                  Amount
                  {sortKey ===
                    "amount" &&
                    (sortDirection ===
                    "asc"
                      ? "▲"
                      : "▼")}
                </span>
              </th>

              <th className="px-5 py-4 text-right">
                Actions
              </th>
            </tr>
          </thead>

<tbody className="divide-y divide-gray-100 text-sm">

  {paginatedOrders.map(
    (row) => {

      const pickupStatus =
        row.orderstatus?.find(
          (s: any) =>
            [
              "inTransit",
              "pickedUp",
            ].includes(
              s.status
            )
        );

      const deliveryStatus =
        row.orderstatus?.find(
          (s: any) =>
            s.status ===
            "delivered"
        );

      const pickupTime =
        pickupStatus?.created_at;

      const deliveryTime =
        deliveryStatus?.created_at;

      return (
        <tr
          key={row.id}
          className="
            border-b border-gray-100
            transition-all
            hover:bg-gray-50
          "
        >

          {/* ORDER ID */}
          <td className="px-5 py-5 align-top">
            <div>
              <p className="font-mono text-sm font-bold text-black">
                #{row.id}
              </p>

              <p className="mt-1 text-xs text-gray-400">
                {new Date(
                  row?.created_at ||
                    new Date()
                ).toLocaleString(
                  "en-IN",
                  {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  }
                )}
              </p>
            </div>
          </td>

          {/* DATE */}
          <td className="px-5 py-5 align-top">
            <div className="inline-flex rounded-2xl bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-700">
              {new Date(
                row?.created_at ||
                  new Date()
              ).toLocaleString(
                "en-IN",
                {
                  day: "2-digit",
                  month: "short",
                  hour: "2-digit",
                  minute: "2-digit",
                }
              )}
            </div>
          </td>

          {/* CUSTOMER */}
          <td className="px-5 py-5 align-top">
            <div className="min-w-[180px]">
              <p className="text-sm font-bold text-black">
                {
                  row.sender_name
                }
              </p>

              <p className="mt-1 text-xs text-gray-500">
                {
                  row.sender_phone
                }
              </p>

            </div>
          </td>

          {/* STATUS */}
          <td className="px-5 py-5 align-top">
            <span
              className={`
                inline-flex
                rounded-full
                px-3
                py-1.5
                text-xs
                font-semibold
                ${
                  row.status ===
                  "delivered"
                    ? "bg-emerald-100 text-emerald-700"
                    : row.status ===
                      "cancelled"
                    ? "bg-red-100 text-red-700"
                    : "bg-blue-100 text-blue-700"
                }
              `}
            >
              {row.status}
            </span>
          </td>

{/* PICKUP */}
<td className="px-5 py-4 align-top">
  <div className="flex min-w-[220px] flex-col gap-2">

    {/* PARTNER */}
    <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
      <span className="rounded-full bg-black px-2 py-1 text-[10px] font-semibold text-white">
        P
      </span>

      <p className="truncate text-xs font-semibold text-gray-800">
        {row.pickupPartner || "-"}
      </p>
    </div>

    {/* TIME */}
    <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
      <span className="text-[10px] font-bold text-gray-500">
        TIME
      </span>

      <p className="text-xs font-medium text-gray-700">
        {pickupTime
          ? new Date(
              pickupTime
            ).toLocaleString(
              "en-IN",
              {
                day: "2-digit",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              }
            )
          : "-"}
      </p>
    </div>

    {/* ZONE */}
    <div className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-3 py-2">
      <span className="text-[10px] font-bold text-gray-500">
        ZONE
      </span>

      <p className="text-xs font-medium text-gray-700">
        {row.pickupZoneId || "-"}
      </p>
    </div>
  </div>
</td>

{/* DELIVERY */}
<td className="px-5 py-4 align-top">
  <div className="flex min-w-[220px] flex-col gap-2">

    {/* PARTNER */}
    <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2">
      <span className="rounded-full bg-blue-600 px-2 py-1 text-[10px] font-semibold text-white">
        D
      </span>

      <p className="truncate text-xs font-semibold text-gray-800">
        {row.deliveryPartner || "-"}
      </p>
    </div>

    {/* TIME */}
    <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2">
      <span className="text-[10px] font-bold text-blue-500">
        TIME
      </span>

      <p className="text-xs font-medium text-gray-700">
        {deliveryTime
          ? new Date(
              deliveryTime
            ).toLocaleString(
              "en-IN",
              {
                day: "2-digit",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
              }
            )
          : "-"}
      </p>
    </div>

    {/* ZONE */}
    <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2">
      <span className="text-[10px] font-bold text-blue-500">
        ZONE
      </span>

      <p className="text-xs font-medium text-gray-700">
        {row.deliveryZoneId || "-"}
      </p>
    </div>
  </div>
</td>

          {/* AMOUNT */}
          <td className="px-5 py-5 align-top text-right">
            <div>
              <p className="text-lg font-bold text-black">
                ₹
                {Number(
                  row.amount || 0
                ).toFixed(2)}
              </p>

              <p className="mt-1 text-xs text-gray-400">
                {
                  row.payment_method
                }
              </p>
            </div>
          </td>

          {/* ACTIONS */}
          <td className="px-5 py-5 align-top">
            <div className="flex items-center justify-end gap-2">

              <button
                onClick={() =>
                  handleViewClick(
                    row
                  )
                }
                className="
                  rounded-2xl
                  bg-black
                  px-4
                  py-2.5
                  text-xs
                  font-semibold
                  text-white
                  transition
                  hover:opacity-90
                  active:scale-[0.98]
                "
              >
                View
              </button>

              {!row.deliveryPartnerID && (
                <button
                  onClick={() =>
                    handleAssignClick(
                      row
                    )
                  }
                  className="
                    rounded-2xl
                    bg-blue-600
                    px-4
                    py-2.5
                    text-xs
                    font-semibold
                    text-white
                    transition
                    hover:bg-blue-700
                    active:scale-[0.98]
                  "
                >
                  Assign
                </button>
              )}
            </div>
          </td>
        </tr>
      );
    }
  )}

  {!paginatedOrders.length && (
    <tr>
      <td
        colSpan={8}
        className="px-5 py-16 text-center"
      >
        <p className="text-sm text-gray-400">
          No orders to display
        </p>
      </td>
    </tr>
  )}
</tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="border-t border-gray-100 p-4">

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <p className="text-sm text-gray-500">
            Page {currentPage} of{" "}
            {totalPages}
          </p>

          <div className="flex items-center gap-2">

            <button
              type="button"
              className="rounded-2xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition active:scale-[0.98] disabled:opacity-50"
              onClick={() =>
                setPage((p) =>
                  Math.max(
                    1,
                    p - 1
                  )
                )
              }
              disabled={
                currentPage === 1
              }
            >
              Prev
            </button>

            <button
              type="button"
              className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white transition active:scale-[0.98] disabled:opacity-50"
              onClick={() =>
                setPage((p) =>
                  Math.min(
                    totalPages,
                    p + 1
                  )
                )
              }
              disabled={
                currentPage ===
                totalPages
              }
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* MODALS */}
      <OrderActionModal
        isOpen={
          isActionModalOpen
        }
        onClose={
          handleActionModalClose
        }
        order={selectedOrder}
        actionType={actionType}
        onConfirm={
          handleConfirmAction
        }
        users={users}
      />

      <OrderDetailModal
        isOpen={
          isDetailModalOpen
        }
        onClose={
          handleDetailModalClose
        }
        order={selectedOrder}
      />
    </div>
  );
};

export default OrderList;