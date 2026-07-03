"use client";

import React, { useState } from "react";
import { UserProfile } from "../../services/userService";
import { updateOrderSetails } from "@/app/services/orderService";

interface OrderActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: any;
  actionType: "assign" | "status";
  onConfirm: (orderId: string, value: string) => void;
  users: UserProfile[];
  isDark?: boolean;
}

const OrderActionModal: React.FC<OrderActionModalProps> = ({
  isOpen,
  onClose,
  order,
  actionType,
  onConfirm,
  users,
  isDark = false,
}) => {
  const [selectedValue, setSelectedValue] = useState("");

  if (!isOpen) return null;

  const handleConfirm = async () => {
    if (order && selectedValue) {
      onConfirm(order.id, selectedValue);
      setSelectedValue("");
      onClose();
    }
    const selectedDeliveryPartner = users.find((i) => i.id === selectedValue);
    await updateOrderSetails({
      orderId: order.id,
      deliveryPartner: selectedDeliveryPartner?.full_name,
      deliveryPartnerID: selectedDeliveryPartner?.id,
    });
  };

  const renderContent = () => {
    if (actionType === "assign") {
      const deliveryPartners = users.filter(
        (user) => user.role === "delivery_partner" || user.role === "deliveryPartner",
      );
      return (
        <div>
          <label
            htmlFor="worker-select"
            className={`mb-2.5 block text-xs font-bold uppercase tracking-wider ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Assign worker to Order {order?.id}
          </label>
          <select
            id="worker-select"
            value={selectedValue}
            onChange={(e) => setSelectedValue(e.target.value)}
            className={`mt-1.5 block w-full rounded-2xl border px-4 py-3 text-xs font-semibold outline-none transition cursor-pointer ${
              isDark
                ? "bg-slate-950 border-slate-800 text-slate-205 text-slate-200 focus:border-emerald-500/50"
                : "bg-slate-50 border-slate-202 text-slate-705 focus:border-black border-slate-200 text-slate-700"
            }`}
          >
            <option value="">Select a worker</option>
            {deliveryPartners.map((worker) => (
              <option key={worker.id} value={worker.id}>
                {worker.full_name || worker.id}
              </option>
            ))}
          </select>
        </div>
      );
    } else if (actionType === "status") {
      const statuses = [
        "Pending",
        "Assigned",
        "Picked Up",
        "Delivered",
        "Cancelled",
      ];
      return (
        <div>
          <label
            htmlFor="status-select"
            className={`mb-2.5 block text-xs font-bold uppercase tracking-wider ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Change status for Order {order?.id}
          </label>
          <select
            id="status-select"
            value={selectedValue}
            onChange={(e) => setSelectedValue(e.target.value)}
            className={`mt-1.5 block w-full rounded-2xl border px-4 py-3 text-xs font-semibold outline-none transition cursor-pointer ${
              isDark
                ? "bg-slate-950 border-slate-800 text-slate-200 focus:border-emerald-500/50"
                : "bg-slate-50 border-slate-200 text-slate-700 focus:border-black"
            }`}
          >
            <option value="">Select a status</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="fixed inset-0 z-50 flex h-full w-full items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
      <div className={`w-full max-w-sm rounded-[28px] border p-6 shadow-2xl transition-all duration-300 ${
        isDark ? "bg-slate-950 border-slate-900 text-white" : "bg-white border-slate-200 text-slate-900"
      }`}>
        <h3 className="mb-4 text-base font-extrabold tracking-tight">
          {actionType === "assign" ? "Assign Worker" : "Change Order Status"}
        </h3>
        {renderContent()}
        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className={`rounded-2xl border px-5 py-2.5 text-xs font-bold transition active:scale-95 ${
              isDark
                ? "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
                : "border-slate-200 bg-white text-slate-705 hover:bg-slate-50 text-slate-700"
            }`}
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="rounded-2xl bg-emerald-600 hover:bg-emerald-500 px-5 py-2.5 text-xs font-bold text-white transition active:scale-95 disabled:opacity-40"
            disabled={!selectedValue}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderActionModal;
