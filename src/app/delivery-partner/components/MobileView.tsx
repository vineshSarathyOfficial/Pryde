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

// const COVER_OPTIONS = ["No", "Office Envelope", "A4 Bag", "Paper Bag"] as const;
// const COVER_PRICE = 9;
// const PREMIUM_PRICE = 49;

const MobileView = ({
  order,
  onClose,
  refetch,
  type,
  isEmbed = false,
}: {
  order: order;
  onClose: () => void;
  refetch: () => void;
  type: "pickup" | "delivery";
  isEmbed?: boolean;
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
    // if ((order.payment_method === "cash" && !order.cash_collected) ) {
    //   showNotification({
    //     message: "Please collect cash first!",
    //     type: "error",
    //   });
    //   return;
    // }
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

      // COP -> COD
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

  // const getCoverPrice = () => {
  //   const coverAlreadyAdded = order?.need_cover;
  //   if (selectedCover !== "No" && !coverAlreadyAdded) return COVER_PRICE;
  //   if (selectedCover === "No" && coverAlreadyAdded) return -COVER_PRICE;
  //   return 0;
  // };
  // const getPremiumPrice = () => {
  //   const premiumAlreadyAdded = order?.isSecured;
  //   if (isPremiumSelected && !premiumAlreadyAdded) return PREMIUM_PRICE;
  //   if (!isPremiumSelected && premiumAlreadyAdded) return -PREMIUM_PRICE;
  //   return 0;
  // };
  // const getAdditionalAmount = () => getCoverPrice() + getPremiumPrice();
  // const getNewTotal = () => (Number(order.amount) + getAdditionalAmount()).toFixed(2);

  return (
    <div className="w-full">
      <div className="rounded-lg border p-4" id="pdf-content">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <p className="font-bold">Delivered By:</p>
            <p>PRYDE DELIVERY</p>
            <p>F2L Logistics Pvt Ltd</p>
            <p>Chromepet, New colony,</p>
            <p>Chennai - 600 044.</p>
            <p>Phone No: 7904451578</p>
          </div>
          <img src="/logoPng.png" alt="Pryde Logo" className="w-24" />
        </div>
        <div className="my-4 border-y py-2 text-center">
          <p className="text-lg font-bold">Order Id: {order.id}</p>
        </div>
        <div className="mb-4 flex justify-between">
          <div>
            <p className="font-bold">Sender Details:</p>
            <p>{order.sender_name}</p>
            <p className="w-[200px] text-sm">{order.sender_address}</p>
            <p className="text-sm">Phone No: {order.sender_phone}</p>
          </div>
          <div className="flex h-24 w-24 items-center justify-center bg-gray-200">
            Zone {order.pickupZoneId}
          </div>
        </div>
        <div className="flex justify-between">
          <div className="flex h-24 w-24 items-center justify-center bg-gray-200">
            Zone {order.deliveryZoneId}
          </div>
          <div>
            <p className="font-bold">Receiver Details:</p>
            <p>{order.receiver_name}</p>
            <p className="w-[200px] text-sm">{order.receiver_address}</p>
            <p className="text-sm">Phone No: {order.receiver_phone}</p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 border-y">
          <div className="border-r p-2">
            <p className="font-bold">Package Type</p>
            <p className="text-sm">{order.package_type}</p>
          </div>
          <div className="border-r p-2">
            <p className="font-bold">Package Content</p>
            <p className="text-sm">
              {order.package_contains} {order.isSecured && "(Premium)"}
            </p>
          </div>
          <div className="p-2">
            <p className="font-bold">Order Value</p>
            <p className="text-sm">{order.package_value}</p>
          </div>
          <div className="border-t border-r p-2">
            <p className="font-bold">Cover</p>
            <p>{order?.need_cover ? order?.cover_options : "No"}</p>
          </div>
          <div className="border-t border-r p-2">
            <p className="font-bold">Weight</p>
            <p className="text-sm">{order.package_weight_category} Kg</p>
          </div>
          <div className="border-t p-2">
            <p className="font-bold">Amount</p>
            <p className="text-sm">₹ {order.amount}</p>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {/* Payment Button */}
        {/* Payment Section */}
        {!isEmbed && !hidePaymentSection && (
          <>
            {order?.cash_collected ? (
              <button
                disabled
                className="w-full rounded-2xl bg-emerald-600 py-3 text-base font-semibold text-white opacity-70"
              >
                Payment Received
              </button>
            ) : (
              <div className="flex items-center gap-2">
                {/* Receive */}
                <button
                  className="flex-1 rounded-2xl bg-black py-3 text-base font-semibold text-white shadow-sm transition active:scale-[0.98]"
                  onClick={handleStatusChange}
                  disabled={loading}
                >
                  {loading ? "Loading..." : `Receive ₹ ${order.amount}`}
                </button>

                {/* Show only for pickup */}
                {type === "pickup" && (
                  <button
                    className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition active:scale-[0.98]"
                    onClick={() => handleNotReceived()}
                  >
                    Not Received
                  </button>
                )}
              </div>
            )}
          </>
        )}

        {/* OTP Section */}
        {!isEmbed &&
          (showOtpInput ? (
            <OTPInput
              onVerify={async (otp) => {
                await handleOtpSubmit(otp);
              }}
              onResend={async () => {
                const phone =
                  type === "pickup" ? order.sender_phone : order.receiver_phone;

                await sendOtp(phone, { suppressAlert: true });

                showNotification({
                  message: "A new OTP has been sent",
                  type: "success",
                });
              }}
            />
          ) : (
            ((type === "pickup" && order.otp?.pickup) ||
              (type === "delivery" && order.otp?.delivery)) && (
              <button
                className="w-full rounded-2xl bg-black py-3 text-base font-semibold text-white shadow-sm transition active:scale-[0.98]"
                onClick={() => {
                  setShowOtpInput(true);

                  void sendOtp(
                    type === "pickup"
                      ? order.sender_phone
                      : order.receiver_phone,
                  ).catch(() => {});
                }}
              >
                Enter OTP
              </button>
            )
          ))}

        {/* Add-on Card */}
        {/* Add Amount Card */}
        {showAddOnOptions && (
          <div className="space-y-5 rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
            {/* Header */}
            <div>
              <p className="text-lg font-bold text-gray-900">
                Additional Charges
              </p>
            </div>

            {/* Input */}
            <div className="space-y-2">
              <div className="flex items-center rounded-2xl border border-gray-200 bg-gray-50 px-4">
                <span className="text-lg font-semibold text-gray-500">₹</span>

                <input
                  type="number"
                  min="0"
                  placeholder="Enter amount"
                  value={additionalAmount || ""}
                  onChange={(e) => setAdditionalAmount(Number(e.target.value))}
                  className="w-full bg-transparent px-3 py-4 text-lg font-semibold text-black outline-none"
                />
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2 rounded-2xl bg-gray-50 p-4">
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Current Amount</span>

                <span>₹{order.amount}</span>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Additional Amount</span>

                <span>₹{additionalAmount || 0}</span>
              </div>

              <div className="border-t border-gray-200 pt-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">New Total</span>

                  <span className="text-2xl font-bold text-black">
                    ₹
                    {(
                      Number(order.amount) + Number(additionalAmount || 0)
                    ).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            {/* Save */}
            <button
              className="w-full rounded-2xl bg-black py-3 text-base font-semibold text-white shadow-sm transition active:scale-[0.98]"
              onClick={updateAddOns}
              disabled={updatingAddOns}
            >
              {updatingAddOns ? "Updating..." : "Save Amount"}
            </button>
          </div>
        )}

        {/* Pickup Buttons */}
        {!isEmbed && type === "pickup" && (
          <div className="flex items-center gap-2">
            <button
              disabled={orderCollectLoading}
              className="flex-1 rounded-2xl bg-black py-3 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98]"
              onClick={handleCollectOrder}
            >
              {orderCollectLoading ? "Loading..." : "Collect Order"}
            </button>

            {type === "pickup" && (
              <button
                className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98]"
                onClick={() => setShowAddOnOptions(!showAddOnOptions)}
              >
                {showAddOnOptions ? "Close" : "More"}
              </button>
            )}
          </div>
        )}

        {/* Delivery */}
        {!isEmbed && type === "delivery" && (
          <button
            disabled={orderCollectLoading}
            className="w-full rounded-2xl bg-black py-3 text-base font-semibold text-white shadow-sm transition active:scale-[0.98]"
            onClick={handleCompleteDelivery}
          >
            {orderCollectLoading ? "Loading..." : "Deliver Order"}
          </button>
        )}

        {/* Cancel Section */}
        {showCancelOptions ? (
          <div className="overflow-hidden rounded-3xl border border-red-100 bg-white shadow-sm">
            {/* Header */}
            <div className="border-b border-gray-100 px-4 py-4">
              <p className="font-semibold text-gray-900">Cancel Order</p>

              <p className="mt-1 text-sm text-gray-500">
                Select a reason below
              </p>
            </div>

            {/* Options */}
            <div className="divide-y divide-gray-100">
              {[
                "Entered wrong location",
                "Customer not picking phone",
                "Customer not available",
                "Customer cancelled order",
              ].map((reason) => (
                <button
                  key={reason}
                  className="flex w-full items-center justify-between px-4 py-4 text-left transition hover:bg-gray-50 active:bg-gray-100"
                  onClick={() => handleCancelOrder(reason)}
                >
                  <span className="text-sm font-medium text-gray-700">
                    {reason}
                  </span>

                  <span className="text-gray-400">→</span>
                </button>
              ))}
            </div>

            {/* Back */}
            <div className="p-3">
              <button
                className="w-full rounded-2xl bg-black py-3 text-sm font-semibold text-white transition active:scale-[0.98]"
                onClick={() => setShowCancelOptions(false)}
              >
                Back
              </button>
            </div>
          </div>
        ) : (
          <button
            className="w-full rounded-2xl bg-red-600 py-3 text-base font-semibold text-white shadow-sm transition active:scale-[0.98]"
            onClick={() => setShowCancelOptions(true)}
          >
            Cancel Order
          </button>
        )}
      </div>
    </div>
  );
};

export default MobileView;
