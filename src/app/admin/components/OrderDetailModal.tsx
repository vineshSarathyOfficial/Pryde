import React from "react";
import { OrderData } from "../../services/orderService";
import {
  User,
  Phone,
  MapPin,
  Box,
  ShieldCheck,
  Layers,
  Calendar,
  CreditCard,
  Map,
  X
} from "lucide-react";

interface OrderDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: OrderData | null;
  isDark?: boolean;
}

const OrderDetailModal: React.FC<OrderDetailModalProps> = ({
  isOpen,
  onClose,
  order,
  isDark = false,
}) => {
  if (!isOpen || !order) return null;

  const showLwhDimensions =
    order.package_dimension_lwh &&
    (order.package_dimension_lwh.length > 0 ||
      order.package_dimension_lwh.width > 0 ||
      order.package_dimension_lwh.height > 0);

  const showFtDimensions =
    order.package_dimension_ft &&
    (order.package_dimension_ft.feet > 0 || order.package_dimension_ft.inch > 0);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm p-4 md:items-center animate-fade-in">
      {/* Modal Card */}
      <div className={`max-h-[92vh] w-full overflow-hidden rounded-t-[32px] border shadow-2xl md:max-w-2xl md:rounded-[32px] transition-all duration-300 flex flex-col ${
        isDark ? "bg-slate-950 border-slate-900 text-white" : "bg-white border-slate-200 text-slate-900"
      }`}>
        {/* Header */}
        <div className={`sticky top-0 z-10 border-b px-6 py-4.5 shrink-0 ${isDark ? "bg-slate-950 border-slate-900" : "bg-white border-slate-100"}`}>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Order Details
              </p>
              <h2 className={`mt-1.5 text-2xl font-black tracking-tight ${isDark ? "text-white" : "text-black"}`}>
                #{order.id}
              </h2>
            </div>

            {/* Close & Status */}
            <div className="flex items-center gap-3">
              <div
                className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider border ${
                  order.status === "delivered"
                    ? isDark
                      ? "bg-emerald-950/40 border-emerald-900/30 text-emerald-400"
                      : "bg-emerald-50 border-emerald-100/50 text-emerald-700"
                    : order.status === "cancelled"
                      ? isDark
                        ? "bg-red-950/40 border-red-900/30 text-red-400"
                        : "bg-red-50 border-red-100/50 text-red-700"
                      : isDark
                        ? "bg-blue-950/40 border-blue-900/30 text-blue-400"
                        : "bg-blue-50 border-blue-100/50 text-blue-700"
                }`}
              >
                {order.status}
              </div>
              <button
                onClick={onClose}
                className={`flex h-8 w-8 items-center justify-center rounded-xl border transition ${
                  isDark
                    ? "border-slate-800 bg-slate-900 text-slate-400 hover:text-white"
                    : "border-slate-200 bg-slate-50 text-slate-600 hover:text-black"
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          
          {/* 1. Payment & Amount Summary */}
          <div className={`rounded-3xl border p-5 transition-all ${
            isDark ? "bg-slate-900/30 border-slate-900" : "bg-white border-slate-200/60 shadow-xs"
          }`}>
            <div className="flex items-center justify-between border-b pb-3 mb-4 border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-indigo-500" />
                <h3 className={`text-base font-bold ${isDark ? "text-slate-250 text-slate-200" : "text-black"}`}>Payment Breakdown</h3>
              </div>
              <span className={`text-sm font-black ${isDark ? "text-emerald-400" : "text-emerald-600"}`}>
                ₹{Number(order.amount || 0).toFixed(2)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Payment Method</p>
                <p className="mt-1 text-sm font-semibold capitalize">{order.payment_method || "N/A"}</p>
              </div>
              {order.cash_payment_type && (
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Cash Type</p>
                  <p className="mt-1 text-sm font-semibold">{order.cash_payment_type === "COD" ? "Cash on Delivery (COD)" : "Cash on Pickup (COP)"}</p>
                </div>
              )}
              {order.transaction_id && (
                <div className="col-span-2 sm:col-span-1">
                  <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Transaction ID</p>
                  <p className="mt-1 text-sm font-mono font-semibold truncate">{order.transaction_id}</p>
                </div>
              )}
            </div>
          </div>

          {/* 2. Sender Details */}
          <div className={`rounded-3xl border p-5 transition-all ${
            isDark ? "bg-slate-900/30 border-slate-900" : "bg-white border-slate-200/60 shadow-xs"
          }`}>
            <div className="flex items-center justify-between border-b pb-3 mb-4 border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-blue-500" />
                <h3 className={`text-base font-bold ${isDark ? "text-slate-200" : "text-black"}`}>Sender</h3>
              </div>
              <div className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                isDark ? "bg-blue-950/40 text-blue-400 border border-blue-900/30" : "bg-blue-50 text-blue-700"
              }`}>
                Pickup
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Name</p>
                <p className="mt-1 text-sm font-semibold">{order.sender_name}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Phone</p>
                <a href={`tel:${order.sender_phone}`} className="mt-1 block text-sm font-semibold text-blue-500 hover:underline">
                  {order.sender_phone}
                </a>
              </div>
              <div className="sm:col-span-2">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Address</p>
                <p className={`mt-1 text-sm font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  {order.sender_address}
                </p>
              </div>
            </div>
          </div>

          {/* 3. Receiver Details */}
          <div className={`rounded-3xl border p-5 transition-all ${
            isDark ? "bg-slate-900/30 border-slate-900" : "bg-white border-slate-200/60 shadow-xs"
          }`}>
            <div className="flex items-center justify-between border-b pb-3 mb-4 border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <User className="h-4 w-4 text-emerald-500" />
                <h3 className={`text-base font-bold ${isDark ? "text-slate-200" : "text-black"}`}>Receiver</h3>
              </div>
              <div className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                isDark ? "bg-emerald-950/40 text-emerald-400 border border-emerald-900/30" : "bg-emerald-50 text-emerald-700"
              }`}>
                Delivery
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Name</p>
                <p className="mt-1 text-sm font-semibold">{order.receiver_name}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Phone</p>
                <a href={`tel:${order.receiver_phone}`} className="mt-1 block text-sm font-semibold text-blue-500 hover:underline">
                  {order.receiver_phone}
                </a>
              </div>
              <div className="sm:col-span-2">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Address</p>
                <p className={`mt-1 text-sm font-medium ${isDark ? "text-slate-300" : "text-slate-700"}`}>
                  {order.receiver_address}
                </p>
              </div>
            </div>
          </div>

          {/* 4. Package Info */}
          <div className={`rounded-3xl border p-5 transition-all ${
            isDark ? "bg-slate-900/30 border-slate-900" : "bg-white border-slate-200/60 shadow-xs"
          }`}>
            <div className="flex items-center gap-2 border-b pb-3 mb-4 border-slate-100 dark:border-slate-800">
              <Box className="h-4 w-4 text-emerald-500" />
              <h3 className={`text-base font-bold ${isDark ? "text-slate-200" : "text-black"}`}>Package Information</h3>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Type</p>
                <p className="mt-1 text-sm font-bold uppercase">{order.package_type}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Weight Class</p>
                <p className="mt-1 text-sm font-semibold capitalize">{order.package_weight_category || "N/A"}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Weight</p>
                <p className="mt-1 text-sm font-semibold">
                  {order.package_weight} {order.package_measure_unit}
                </p>
              </div>

              {showLwhDimensions && (
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Dimensions (LWH)</p>
                  <p className="mt-1 text-sm font-semibold">
                    {order.package_dimension_lwh?.length} × {order.package_dimension_lwh?.width} × {order.package_dimension_lwh?.height} cm
                  </p>
                </div>
              )}

              {showFtDimensions && (
                <div>
                  <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Dimensions (Ft/In)</p>
                  <p className="mt-1 text-sm font-semibold">
                    {order.package_dimension_ft?.feet} ft {order.package_dimension_ft?.inch} in
                  </p>
                </div>
              )}

              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Insurance Value</p>
                <p className="mt-1 text-sm font-bold text-emerald-550 text-emerald-500">₹{order.package_value}</p>
              </div>

              <div className="col-span-2">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Contains</p>
                <p className="mt-1 text-sm font-semibold">{order.package_contains}</p>
              </div>
            </div>
          </div>

          {/* 5. Add-ons & Security */}
          <div className={`rounded-3xl border p-5 transition-all ${
            isDark ? "bg-slate-900/30 border-slate-900" : "bg-white border-slate-200/60 shadow-xs"
          }`}>
            <div className="flex items-center gap-2 border-b pb-3 mb-4 border-slate-100 dark:border-slate-800">
              <ShieldCheck className="h-4 w-4 text-teal-500" />
              <h3 className={`text-base font-bold ${isDark ? "text-slate-200" : "text-black"}`}>Add-ons & Security</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Package Protection</p>
                <span className={`mt-1.5 inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase border ${
                  order.isSecured
                    ? isDark
                      ? "bg-emerald-950/40 border-emerald-900/30 text-emerald-455"
                      : "bg-emerald-50 border-emerald-100 text-emerald-700"
                    : "bg-slate-100 border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400"
                }`}>
                  {order.isSecured ? "Secured" : "Not Secured"}
                </span>
              </div>

              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Envelope Cover</p>
                <span className={`mt-1.5 inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase border ${
                  order.need_cover
                    ? isDark
                      ? "bg-indigo-950/40 border-indigo-900/30 text-indigo-400"
                      : "bg-indigo-50 border-indigo-100 text-indigo-700"
                    : "bg-slate-100 border-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400"
                }`}>
                  {order.need_cover ? order.cover_options || "Yes" : "None"}
                </span>
              </div>
            </div>
          </div>

          {/* 6. Schedule & Zones */}
          <div className={`rounded-3xl border p-5 transition-all ${
            isDark ? "bg-slate-900/30 border-slate-900" : "bg-white border-slate-200/60 shadow-xs"
          }`}>
            <div className="flex items-center gap-2 border-b pb-3 mb-4 border-slate-100 dark:border-slate-800">
              <Calendar className="h-4 w-4 text-purple-500" />
              <h3 className={`text-base font-bold ${isDark ? "text-slate-200" : "text-black"}`}>Schedule & Location Zones</h3>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Pickup Schedule</p>
                <p className="mt-1 text-sm font-semibold">
                  {order.schedule_pickup_date
                    ? new Date(order.schedule_pickup_date).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                    : "Immediate"}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Pickup Zone</p>
                <p className="mt-1 text-sm font-semibold capitalize">{order.pickupZoneId || "-"}</p>
              </div>

              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Delivery Zone</p>
                <p className="mt-1 text-sm font-semibold capitalize">{order.deliveryZoneId || "-"}</p>
              </div>
            </div>
          </div>

          {/* 7. Assigned Partner */}
          <div className={`rounded-3xl border p-5 transition-all ${
            isDark ? "bg-slate-900/30 border-slate-900" : "bg-white border-slate-200/60 shadow-xs"
          }`}>
            <div className="flex items-center gap-2 border-b pb-3 mb-4 border-slate-100 dark:border-slate-800">
              <Map className="h-4 w-4 text-orange-500" />
              <h3 className={`text-base font-bold ${isDark ? "text-slate-200" : "text-black"}`}>Assigned Courier</h3>
            </div>

            <div className={`flex items-center justify-between rounded-2xl p-4 border ${
              isDark ? "bg-slate-900 border-slate-850/80" : "bg-slate-50 border-slate-100"
            }`}>
              <div>
                <p className="text-sm font-bold">{order.deliveryPartner || "Unassigned"}</p>
                <p className="mt-0.5 text-[10px] font-bold text-slate-400 uppercase">Active Delivery Partner</p>
              </div>

              <div className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                order.deliveryPartnerID
                  ? isDark
                    ? "bg-emerald-950/40 text-emerald-450 border border-emerald-900/30"
                    : "bg-emerald-50 text-emerald-700"
                  : "bg-slate-200 text-slate-600 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400"
              }`}>
                {order.deliveryPartnerID ? "Active" : "Pending Assignment"}
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className={`sticky bottom-0 border-t p-4 shrink-0 ${isDark ? "bg-slate-950 border-slate-900" : "bg-white border-slate-100"}`}>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className={`flex-1 rounded-2xl py-3.5 text-xs font-bold transition active:scale-[0.98] ${
                isDark ? "bg-slate-800 hover:bg-slate-700 text-slate-200" : "bg-black hover:opacity-90 text-white"
              }`}
            >
              Close Details
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailModal;
