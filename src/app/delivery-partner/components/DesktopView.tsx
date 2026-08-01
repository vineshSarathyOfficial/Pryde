"use client";

import React, { useState } from "react";
import OTPInput from "./OTPInput";
import { order } from "../page";
import {
  updateOrderStatus,
  completePickup,
  completeDelivery,
  cancelOrder,
  recordPartnerEarning,
} from "../services";
import { sendOtp, verifyOtp } from "@/app/services/otpService";
import { showNotification } from "@/app/components/NotificationAlert";
import { orderPickedUpMessage } from "@/app/services/messageServices";

interface DesktopViewProps {
  order: order;
  onClose: () => void;
  refetch: () => void;
  type: "pickup" | "delivery";
  isEmbed?: boolean;
}

const formatStatus = (status?: string) => {
  if (!status) return "Pending";
  if (status === "received-at-hub") return "Received at Hub";
  return status
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (char) => char.toUpperCase())
    .trim();
};

const DesktopView: React.FC<DesktopViewProps> = ({
  order,
  onClose,
  refetch,
  type,
  isEmbed = false,
}) => {
  const [showOtpInput, setShowOtpInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderCollectLoading, setOrderCollectLoading] = useState(false);
  const [showCancelOptions, setShowCancelOptions] = useState(false);
  const [showAddOnOptions, setShowAddOnOptions] = useState(false);
  const [hidePaymentSection, setHidePaymentSection] = useState(false);
  const [additionalAmount, setAdditionalAmount] = useState(0);
  const [updatingAddOns, setUpdatingAddOns] = useState(false);

  const handleStatusChange = async () => {
    setLoading(true);
    try {
      const response = await recordPartnerEarning(order.id, type);
      if (response?.success) {
        refetch();
        showNotification({
          message: "Payment recorded successfully",
          type: "success",
        });
      }
    } catch (error: any) {
      showNotification({
        message: error?.message || "Failed to record payment",
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async (otp: string) => {
    try {
      if (type === "pickup") {
        await verifyOtp(
          Number(order.sender_phone),
          Number(otp),
          order.sender_name,
          true,
        ).then(async (res) => {
          if (res?.success) {
            showNotification({
              message: "Verification successful!",
              type: "success",
            });
            const orderToUpdate = {
              ...order,
              otp: { ...order.otp, pickup: false },
            };
            const updateRes = await updateOrderStatus(orderToUpdate);
            refetch();
            if (updateRes?.success) {
              setShowOtpInput(false);
            }
          }
        });
      } else if (type === "delivery") {
        await verifyOtp(
          Number(order.receiver_phone),
          Number(otp),
          order.receiver_name,
          true,
        ).then(async (res) => {
          if (res?.success) {
            showNotification({
              message: "Verification successful!",
              type: "success",
            });
            const updateRes = await updateOrderStatus({
              ...order,
              otp: { ...order.otp, delivery: false },
            });
            refetch();
            if (updateRes?.success) {
              setShowOtpInput(false);
            }
          }
        });
      }
    } finally {
    }
  };

  const handleCollectOrder = async () => {
    if (order.otp?.pickup) {
      showNotification({ message: "Please verify OTP first!", type: "error" });
      return;
    }
    setOrderCollectLoading(true);
    const res = await completePickup(order.id, order.pickupPartnerID);
    if (res?.success) {
      await orderPickedUpMessage({
        name: order.sender_name,
        orderId: order.id,
        phone: order.sender_phone,
        deliveryLocation: order.delivery_location,
      });
      refetch();
      showNotification({ message: "Order Collected!", type: "success" });
      setOrderCollectLoading(false);
      onClose();
    }
    setOrderCollectLoading(false);
  };

  const handleCompleteDelivery = async () => {
    if (order.otp?.delivery) {
      showNotification({ message: "Please verify OTP first!", type: "error" });
      return;
    }
    if (!order.cash_collected) {
      showNotification({ message: "Please collect the cash", type: "error" });
      return;
    }
    setOrderCollectLoading(true);
    const res = await completeDelivery(order.id, order.deliveryPartnerID);
    if (res?.success) {
      refetch();
      showNotification({ message: "Order Delivered!", type: "success" });
      setOrderCollectLoading(false);
      onClose();
    }
    setOrderCollectLoading(false);
  };

  const handleCancelOrder = async (reason: string) => {
    showNotification({ message: `Order cancelled: ${reason}`, type: "info" });
    const res = await cancelOrder(order.id, reason);
    if (res?.success) {
      refetch();
      onClose();
    }
    setShowCancelOptions(false);
  };

  const updateAddOns = async () => {
    setUpdatingAddOns(true);
    try {
      const updatedOrder = {
        ...order,
        amount: (Number(order.amount) + Number(additionalAmount || 0)).toFixed(
          2,
        ),
      };
      const res = await updateOrderStatus(updatedOrder);
      if (res?.success) {
        showNotification({
          message: "Amount updated successfully!",
          type: "success",
        });
        refetch();
        setShowAddOnOptions(false);
        setAdditionalAmount(0);
      }
    } catch (error: any) {
      showNotification({
        message: error?.message || "Failed to update amount",
        type: "error",
      });
    } finally {
      setUpdatingAddOns(false);
    }
  };

  const handleNotReceived = async () => {
    try {
      let updatedType = order.cash_payment_type;
      if (order.cash_payment_type === "COP") {
        updatedType = "COD";
      }
      const updatedOrder = {
        ...order,
        cash_payment_type: updatedType,
        cash_collected: false,
      };
      const res = await updateOrderStatus(updatedOrder);
      if (res?.success) {
        showNotification({
          message:
            updatedType === "COD"
              ? "Payment moved to delivery collection"
              : "Payment updated",
          type: "success",
        });
        refetch();
        setHidePaymentSection(true);
      }
    } catch (error: any) {
      showNotification({
        message: error?.message || "Failed to update payment flow",
        type: "error",
      });
    }
  };

  return (
    <div className="w-full text-slate-800">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN: Logistics Timeline & Specs (60% width) */}
        <div className="space-y-6 lg:col-span-7">
          {/* Visual Route Timeline */}
          <div className="rounded-3xl border border-slate-100 bg-slate-50/30 p-6 shadow-sm">
            <h3 className="mb-4 text-xs font-bold tracking-wider text-slate-400 uppercase">
              Delivery Route Details
            </h3>

            <div className="relative flex flex-col space-y-6">
              {/* Vertical connector line */}
              <div className="absolute top-6 bottom-6 left-[21px] w-0.5 border-l-2 border-dashed border-slate-200"></div>

              {/* Sender Location */}
              <div className="relative flex gap-4">
                <div className="z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-50 text-emerald-500 shadow-sm">
                  <span className="text-base">🟢</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold tracking-wider text-emerald-600 uppercase">
                      Sender / Pickup Location
                    </p>
                    <span className="rounded-lg border border-slate-100 bg-white px-2 py-0.5 text-xs font-bold text-slate-600 shadow-sm">
                      Zone {order.pickupZoneId}
                    </span>
                  </div>
                  <h4 className="mt-1 text-sm font-bold text-slate-800">
                    {order.sender_name}
                  </h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    {order.sender_address}
                  </p>
                  <a
                    href={`tel:${order.sender_phone}`}
                    className="mt-1.5 inline-block text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline"
                  >
                    Phone: {order.sender_phone}
                  </a>
                </div>
              </div>

              {/* Central Hub Checkpoint */}
              <div className="relative flex gap-4">
                <div
                  className={`z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border shadow-sm ${
                    order.status === "received-at-hub"
                      ? "border-amber-500/30 bg-amber-50 text-amber-500"
                      : "border-slate-200 bg-white text-slate-400"
                  }`}
                >
                  <span className="text-sm">🏢</span>
                </div>
                <div className="flex-1 pt-1.5">
                  <div className="flex items-center justify-between">
                    <h5
                      className={`text-xs font-bold tracking-wider uppercase ${
                        order.status === "received-at-hub"
                          ? "text-amber-600"
                          : "text-slate-400"
                      }`}
                    >
                      Central Logistics Hub
                    </h5>
                    {order.status === "received-at-hub" && (
                      <span className="animate-pulse rounded-full border border-amber-500/20 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-600">
                        Awaiting Handoff
                      </span>
                    )}
                  </div>
                  <p className="text-slate-550 mt-0.5 text-xs leading-relaxed">
                    {order.status === "received-at-hub"
                      ? "Parcel is verified and currently holding at the central warehouse."
                      : "Route checkpoint for sorting and zone transitions."}
                  </p>
                </div>
              </div>

              {/* Receiver Location */}
              <div className="relative flex gap-4">
                <div className="z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-rose-500/20 bg-rose-50 text-rose-500 shadow-sm">
                  <span className="text-base">🔴</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <p className="text-rose-605 text-[10px] font-bold tracking-wider uppercase">
                      Receiver / Delivery Location
                    </p>
                    <span className="rounded-lg border border-slate-100 bg-white px-2 py-0.5 text-xs font-bold text-slate-600 shadow-sm">
                      Zone {order.deliveryZoneId}
                    </span>
                  </div>
                  <h4 className="mt-1 text-sm font-bold text-slate-800">
                    {order.receiver_name}
                  </h4>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    {order.receiver_address}
                  </p>
                  <a
                    href={`tel:${order.receiver_phone}`}
                    className="mt-1.5 inline-block text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline"
                  >
                    Phone: {order.receiver_phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Package Specs Grid */}
          <div className="rounded-3xl border border-slate-100 bg-slate-50/20 p-6 shadow-sm">
            <h3 className="text-slate-450 mb-4 text-xs font-bold tracking-wider uppercase">
              Package Specifications
            </h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Package Type
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {order.package_type}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Package Contents
                </p>
                <p className="mt-1 px-2 text-sm font-semibold text-slate-800">
                  {order.package_contains} {order.isSecured && " (Secured)"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Weight Category
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {order.package_weight_category} Kg
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Cover Wrapping
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  {order?.need_cover ? order?.cover_options : "No Cover"}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Declared Value
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">
                  ₹{order.package_value}
                </p>
              </div>

              <div className="rounded-2xl border border-indigo-100/60 bg-indigo-50/20 p-4 text-center shadow-sm">
                <p className="text-[10px] font-bold tracking-wider text-indigo-500 uppercase">
                  Base Amount
                </p>
                <p className="mt-1 text-sm font-extrabold text-indigo-600">
                  ₹{order.amount}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Interactive Billing Ledger & Actions Console (40% width) */}
        <div className="flex h-full flex-col justify-between space-y-6 lg:col-span-5">
          <div className="space-y-6">
            {/* Status overview */}
            <div className="rounded-3xl border border-slate-100 bg-slate-50/50 p-5 shadow-sm">
              <span className="mb-1 block text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                Current Custody Status
              </span>
              <div className="flex items-center justify-between">
                <span className="text-slate-850 text-base font-extrabold tracking-wide uppercase">
                  {formatStatus(order.status)}
                </span>
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${
                    order.status === "delivered"
                      ? "border-emerald-100 bg-emerald-50 text-emerald-600"
                      : order.status === "received-at-hub"
                        ? "border-amber-100 bg-amber-50 text-amber-600"
                        : "border-indigo-100 bg-indigo-50 text-indigo-600"
                  }`}
                >
                  {type === "pickup" ? "Pickup Stage" : "Delivery Stage"}
                </span>
              </div>
            </div>

            {/* Billing Breakdown Ledger */}
            <div className="rounded-3xl border border-slate-100 bg-slate-50/10 p-6 shadow-sm">
              <h3 className="mb-4 text-xs font-bold tracking-wider text-slate-400 uppercase">
                Payment & Billing Details
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between text-slate-500">
                  <span>Base Fare</span>
                  <span className="font-semibold text-slate-800">
                    ₹{order.amount}
                  </span>
                </div>
                <div className="text-slate-505 flex items-center justify-between border-b border-slate-100 pb-3">
                  <span>Additional Charges</span>
                  <span className="font-semibold text-slate-800">₹0.00</span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-bold text-slate-800">Grand Total</span>
                  <span className="text-xl font-black text-indigo-600">
                    ₹{order.amount}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                    Payment Method
                  </span>
                  <span className="mt-0.5 text-xs font-bold text-slate-700">
                    {order.payment_method || "Pending method"}
                  </span>
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-bold ${
                    order.cash_collected
                      ? "border-emerald-100 bg-emerald-50 text-emerald-600"
                      : "border-rose-100 bg-rose-50 text-rose-600"
                  }`}
                >
                  {order.cash_collected
                    ? "Payment Recorded"
                    : "Awaiting Collection"}
                </span>
              </div>
            </div>

            {/* Operational console inputs (Cash / OTP / complete pickup/delivery) */}
            <div className="space-y-3">
              {/* Payment Section (Driver only) */}
              {!isEmbed && !hidePaymentSection && (
                <div className="space-y-3 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
                  <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                    Ledger Action
                  </h4>
                  {order?.cash_collected ? (
                    <button
                      disabled
                      className="w-full cursor-not-allowed rounded-2xl border border-emerald-100 bg-emerald-50 py-3 text-sm font-semibold text-emerald-600"
                    >
                      ✓ Cash Collection Confirmed
                    </button>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        className="flex-1 rounded-2xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98]"
                        onClick={handleStatusChange}
                        disabled={loading}
                      >
                        {loading
                          ? "Recording..."
                          : `Collect Cash: ₹${order.amount}`}
                      </button>
                      {type === "pickup" && (
                        <button
                          className="text-rose-605 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-bold transition hover:bg-rose-100 active:scale-[0.98]"
                          onClick={() => handleNotReceived()}
                        >
                          Not Received
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* OTP section (Driver only) */}
              {!isEmbed &&
                (showOtpInput ? (
                  <div className="border-slate-105 space-y-4 rounded-3xl border bg-white p-6 shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <h4 className="text-xs font-bold tracking-wider text-slate-400 uppercase">
                        OTP Validation
                      </h4>
                      <button
                        onClick={() => setShowOtpInput(false)}
                        className="text-xs font-bold text-indigo-600 hover:underline"
                      >
                        Close
                      </button>
                    </div>
                    <OTPInput
                      onVerify={async (otp) => {
                        await handleOtpSubmit(otp);
                      }}
                      onResend={async () => {
                        const phone =
                          type === "pickup"
                            ? order.sender_phone
                            : order.receiver_phone;
                        await sendOtp(phone, { suppressAlert: true });
                        showNotification({
                          message: "A new OTP has been sent",
                          type: "success",
                        });
                      }}
                    />
                  </div>
                ) : (
                  ((type === "pickup" && order.otp?.pickup) ||
                    (type === "delivery" && order.otp?.delivery)) && (
                    <button
                      className="w-full rounded-2xl bg-slate-900 py-3.5 text-sm font-bold text-white shadow-md transition hover:bg-slate-800 active:scale-[0.98]"
                      onClick={() => {
                        setShowOtpInput(true);
                        void sendOtp(
                          type === "pickup"
                            ? order.sender_phone
                            : order.receiver_phone,
                        ).catch(() => {});
                      }}
                    >
                      🔓 Input Customer Verification OTP
                    </button>
                  )
                ))}

              {/* Add-on charges panel */}
              {showAddOnOptions && (
                <div className="space-y-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
                  <h4 className="text-slate-450 text-xs font-bold tracking-wider uppercase">
                    Apply Miscellaneous Charge
                  </h4>
                  <div className="flex items-center rounded-2xl border border-slate-100 bg-slate-50 px-4">
                    <span className="text-sm font-bold text-slate-400">₹</span>
                    <input
                      type="number"
                      min="0"
                      placeholder="Enter addition"
                      value={additionalAmount || ""}
                      onChange={(e) =>
                        setAdditionalAmount(Number(e.target.value))
                      }
                      className="w-full bg-transparent px-3 py-3 text-sm font-bold text-slate-800 outline-none"
                    />
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3 text-xs text-slate-600">
                    <span>New Total Preview</span>
                    <span className="font-extrabold text-slate-800">
                      ₹
                      {(
                        Number(order.amount) + Number(additionalAmount || 0)
                      ).toFixed(2)}
                    </span>
                  </div>
                  <button
                    className="bg-indigo-650 w-full rounded-xl py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-indigo-700 active:scale-[0.98]"
                    onClick={updateAddOns}
                    disabled={updatingAddOns}
                  >
                    {updatingAddOns ? "Updating..." : "Save Addition"}
                  </button>
                </div>
              )}

              {/* Pickup complete / complete delivery buttons */}
              {!isEmbed && type === "pickup" && (
                <div className="flex items-center gap-2">
                  <button
                    disabled={orderCollectLoading}
                    className="flex-1 rounded-2xl bg-emerald-600 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50"
                    onClick={handleCollectOrder}
                  >
                    {orderCollectLoading
                      ? "Processing..."
                      : "✓ Complete Parcel Pickup"}
                  </button>
                  <button
                    className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:bg-slate-100 active:scale-[0.98]"
                    onClick={() => setShowAddOnOptions(!showAddOnOptions)}
                  >
                    {showAddOnOptions ? "Close" : "More"}
                  </button>
                </div>
              )}

              {!isEmbed && type === "delivery" && (
                <button
                  disabled={orderCollectLoading}
                  className="w-full rounded-2xl bg-emerald-600 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-emerald-700 active:scale-[0.98] disabled:opacity-50"
                  onClick={handleCompleteDelivery}
                >
                  {orderCollectLoading
                    ? "Processing..."
                    : "✓ Confirm Parcel Delivery"}
                </button>
              )}
            </div>
          </div>

          {/* Cancel Order Area */}
          <div className="border-t border-slate-100 pt-4">
            {showCancelOptions ? (
              <div className="border-slate-150 overflow-hidden rounded-3xl border bg-white shadow-sm">
                <div className="border-slate-150 flex items-center justify-between border-b px-4 py-3">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-rose-600 uppercase">
                      Cancel Order
                    </p>
                    <p className="text-slate-550 text-[10px]">
                      Select reason for cancellation
                    </p>
                  </div>
                  <button
                    onClick={() => setShowCancelOptions(false)}
                    className="text-xs font-bold text-slate-600 hover:underline"
                  >
                    Back
                  </button>
                </div>

                <div className="divide-y divide-slate-100">
                  {[
                    "Entered wrong location",
                    "Customer not picking phone",
                    "Customer not available",
                    "Customer cancelled order",
                  ].map((reason) => (
                    <button
                      key={reason}
                      className="text-slate-705 flex w-full items-center justify-between px-4 py-3 text-xs font-semibold hover:bg-slate-50"
                      onClick={() => handleCancelOrder(reason)}
                    >
                      <span>{reason}</span>
                      <span className="text-slate-400">→</span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <button
                className="w-full rounded-2xl border border-rose-200 bg-rose-50 py-3 text-xs font-extrabold text-rose-600 transition hover:bg-rose-100 active:scale-[0.98]"
                onClick={() => setShowCancelOptions(true)}
              >
                ⚠️ Cancel This Shipment
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesktopView;
