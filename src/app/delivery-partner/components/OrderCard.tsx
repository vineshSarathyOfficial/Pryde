import React, { useState } from "react";
import { startDelivery, startPickup, handoff } from "../services";
import { showNotification } from "@/app/components/NotificationAlert";

interface OrderCardProps {
  order: {
    orderId: string;
    sender_name: string;
    sender_address: string;
    receiver_address: string;
    phone: string;
    payment: string;
    paymentColor: string;
    isFirst?: boolean;
    pickup_location?: string;
    status?: string;
    delivery_location: string;
    pickupZoneId?: string;
    deliveryZoneId?: string;
    schedule_pickup_date?: string;
    payment_method?: string;
    package_type?: string;
  };
  index: number;
  onClick: () => void;
  distanceKm?: number | null;
  distanceText?: string | null;
  durationText?: string | null;
  isRecommended?: boolean;
  isEmbed?: boolean;
}

const getStartOfDay = (date: Date) => {
  const normalizedDate = new Date(date);
  normalizedDate.setHours(0, 0, 0, 0);
  return normalizedDate;
};

const getScheduleBadge = (scheduleDate?: string) => {
  if (!scheduleDate) {
    return {
      label: "No Date",
      dateText: "Schedule unavailable",
      className: "bg-gray-100 text-gray-700",
    };
  }

  const orderDate = getStartOfDay(new Date(scheduleDate));
  const today = getStartOfDay(new Date());
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfterTomorrow = new Date(today);
  dayAfterTomorrow.setDate(today.getDate() + 2);

  let label = orderDate.toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
  });
  let className = "bg-gray-100 text-gray-700";

  if (orderDate.getTime() < today.getTime()) {
    label = "Past";
    className = "bg-amber-100 text-amber-700";
  } else if (orderDate.getTime() === today.getTime()) {
    label = "Today";
    className = "bg-green-100 text-green-700";
  } else if (orderDate.getTime() === tomorrow.getTime()) {
    label = "Tomorrow";
    className = "bg-blue-100 text-blue-700";
  } else if (orderDate.getTime() === dayAfterTomorrow.getTime()) {
    label = "Day After";
    className = "bg-purple-100 text-purple-700";
  }

  return {
    label,
    dateText: orderDate.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    }),
    className,
  };
};

const formatStatus = (status?: string) => {
  if (!status) {
    return "Pending";
  }
  if (status === "received-at-hub") {
    return "Received at Hub";
  }

  return status
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase())
    .trim();
};

const formatDistance = (distanceKm?: number | null) => {
  if (distanceKm === null || distanceKm === undefined) {
    return null;
  }

  if (distanceKm < 1) {
    return `${Math.round(distanceKm * 1000)} m away`;
  }

  return `${distanceKm.toFixed(1)} km away`;
};
function isButtonEnabled(afterDate: any): boolean {
  const target = new Date(afterDate).getTime();
  const now = Date.now();

  return now >= target;
}

const OrderCard: React.FC<
  OrderCardProps & { type: "pickup" | "delivery" } & { id: string } & {
    refetch: () => void;
  }
> = ({
  order,
  index,
  onClick,
  type,
  id,
  refetch,
  distanceKm,
  distanceText,
  durationText,
  isRecommended = false,
  isEmbed = false,
}) => {
  const [loading, setLoading] = useState(false);
  const {
    orderId,
    sender_name,
    sender_address,
    receiver_address,
    phone,
    isFirst = false,
    pickupZoneId,
    deliveryZoneId,
    schedule_pickup_date,
  } = order;

  const isEnable = isButtonEnabled(schedule_pickup_date);
  // console.log(isEnable);

  const scheduleBadge = getScheduleBadge(schedule_pickup_date);
  const zoneValue = type === "pickup" ? pickupZoneId : deliveryZoneId;
  const distanceLabel = distanceText || formatDistance(distanceKm);
  // console.log(distanceLabel, "distanceLabel");

  const handleStartDelivery = async () => {
    setLoading(true);
    try {
      // debugger
      if (type === "delivery") {
        if (order.status == "outForDelivery") {
          window.open(order.delivery_location, "_blank");
          return;
        }
        const res = await startDelivery(orderId, id);
        if (res.success) {
          refetch();
          showNotification({ message: "Delivery started!", type: "success" });
          window.open(order.delivery_location, "_blank");
        }
      } else {
        if (order.status == "pickingUp") {
          window.open(order.pickup_location, "_blank");
          return;
        }
        const res = await startPickup(orderId, id);
        if (res.success) {
          refetch();
          showNotification({ message: "Pickup started!", type: "success" });
          window.open(order.pickup_location, "_blank");
        }
      }
    } finally {
      setLoading(false);
    }
  };
  const handleCollectOrder = async () => {
    setLoading(true);
    try {
      const res = await handoff(orderId, id);
      if (res.success) {
        refetch();
        showNotification({ message: res.message, type: "success" });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleHubReceive = async () => {
    setLoading(true);
    try {
      const token =
        typeof window !== "undefined" ? localStorage.getItem("token") : null;
      const res = await fetch("/api/partner/hub-receive", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ orderId }),
      });
      const data = await res.json();
      if (data.success) {
        refetch();
        showNotification({
          message: "Successfully received at Hub!",
          type: "success",
        });
      } else {
        showNotification({
          message: data.error || "Failed to receive at Hub",
          type: "error",
        });
      }
    } catch (err: any) {
      showNotification({
        message: err.message || "An error occurred",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <div
      className={`mb-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all ${
        isEnable
          ? "cursor-pointer hover:-translate-y-0.5 hover:shadow-lg"
          : "cursor-not-allowed opacity-60"
      } `}
      onClick={isEnable ? onClick : () => {}}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
            Order ID
          </p>
          <p className="text-sm font-semibold text-gray-700">{orderId}</p>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          {isRecommended && (
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              Recommended
            </span>
          )}
          {/* {distanceLabel && (
            <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
              {distanceLabel}
            </span>
          )}
          {durationText && (
            <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
              {durationText}
            </span>
          )} */}
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${scheduleBadge.className}`}
          >
            {scheduleBadge.label}
          </span>
          <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
            {type === "pickup" ? "Pickup" : "Delivery"}
          </span>
        </div>
      </div>

      <div className="flex">
        <div className="mr-4 flex flex-col items-center">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white ${
              isFirst ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {index}
          </div>
          <div className="mt-2 h-full w-px bg-gray-200"></div>
        </div>
        <div className="flex-grow">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-bold text-gray-900">{sender_name}</h2>
            {zoneValue && (
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
                {`Zone ${zoneValue}`}
              </span>
            )}
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
              {formatStatus(order.status)}
            </span>
          </div>

          <div className="mb-3 rounded-xl bg-gray-50 p-3">
            <div className="mb-2 flex items-start">
              <span className="mt-1 mr-2 text-green-500">●</span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                  Pickup Address
                </p>
                <p className="text-sm text-gray-700">{sender_address}</p>
              </div>
            </div>
            <div className="flex items-start">
              <span className="mt-1 mr-2 text-red-500">●</span>
              <div>
                <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                  Delivery Address
                </p>
                <p className="text-sm text-gray-700">{receiver_address}</p>
              </div>
            </div>
          </div>

          <div className="mb-4 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-gray-100 bg-white p-3">
              <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                Scheduled
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {scheduleBadge.dateText}
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-3">
              <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                Distance
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {distanceLabel || "Location needed"}
              </p>
            </div>
            <div className="rounded-xl border border-gray-100 bg-white p-3">
              <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                ETA
              </p>
              <p className="mt-1 text-sm font-semibold text-gray-800">
                {durationText || "Calculating route"}
              </p>
            </div>
            {/* <div className="rounded-xl border border-gray-100 bg-white p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Package</p>
              <p className="mt-1 text-sm font-semibold text-gray-800">{package_type || 'Standard'}</p>
            </div> */}
            {/* <div className="rounded-xl border border-gray-100 bg-white p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">Payment</p>
              <p className={`mt-1 text-sm font-semibold ${paymentColor || 'text-gray-800'}`}>{payment || payment_method || 'Pending'}</p>
            </div> */}
            <div className="rounded-xl border border-gray-100 bg-white p-3">
              <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                Contact
              </p>
              <a
                href={`tel:${phone}`}
                onClick={(e) => e.stopPropagation()}
                className="mt-1 block text-sm font-semibold text-blue-600"
              >
                {phone}
              </a>
            </div>
          </div>

          {order.status === "delivered" ? (
            <button className="w-full rounded-lg bg-green-600 py-3 text-lg font-bold text-white">
              Delivered
            </button>
          ) : isEmbed ? (
            <div className="flex flex-col gap-2">
              {type === "pickup" && order.status === "pickedUp" && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    void handleHubReceive();
                  }}
                  disabled={loading}
                  className="w-full rounded-lg bg-emerald-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-500 disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Receive at Hub"}
                </button>
              )}
              {type === "delivery" && order.status === "received-at-hub" && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    void handleCollectOrder();
                  }}
                  disabled={loading}
                  className="w-full rounded-lg bg-indigo-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-500 disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Hand Over to Driver"}
                </button>
              )}
              {type === "delivery" && order.status === "pickedUp" && (
                <div className="flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      void handleHubReceive();
                    }}
                    disabled={loading}
                    className="flex-1 rounded-lg bg-emerald-600 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-500 disabled:opacity-50"
                  >
                    Receive at Hub
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      void handleCollectOrder();
                    }}
                    disabled={loading}
                    className="flex-1 rounded-lg bg-indigo-600 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-500 disabled:opacity-50"
                  >
                    Direct Handover
                  </button>
                </div>
              )}
              {((type === "pickup" && order.status !== "pickedUp") ||
                (type === "delivery" &&
                  order.status !== "pickedUp" &&
                  order.status !== "received-at-hub")) && (
                <div className="w-full rounded-lg bg-slate-100 py-2.5 text-center text-xs font-medium text-slate-500 dark:bg-slate-800/50">
                  {order.status === "pickingUp"
                    ? "Driver picking up parcel..."
                    : order.status === "inTransit"
                      ? "In transit to destination..."
                      : order.status === "delivering" ||
                          order.status === "outForDelivery"
                        ? "Out for delivery..."
                        : `Current Status: ${formatStatus(order.status)}`}
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={(e) => {
                if (isEnable) {
                  e.stopPropagation();
                  if (
                    (order.status === "pickedUp" ||
                      order.status === "received-at-hub") &&
                    type === "delivery"
                  ) {
                    handleCollectOrder();
                    return;
                  }
                  handleStartDelivery();
                }
              }}
              disabled={loading}
              className="w-full rounded-lg bg-red-600 py-3 text-lg font-bold text-white disabled:opacity-50"
            >
              {loading
                ? "Loading..."
                : type === "pickup"
                  ? "Start Pickup"
                  : order.status === "pickedUp" ||
                      order.status === "received-at-hub"
                    ? "Collect order"
                    : "Start Delivery"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
