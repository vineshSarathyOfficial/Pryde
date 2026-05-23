"use client";

import React, { useState } from "react";
import { UserProfile } from "../../services/userService";
import { updateOrderSetails } from "@/app/services/orderService";

interface OrderActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: any; // Replace 'any' with a proper Order type later
  actionType: "assign" | "status";
  onConfirm: (orderId: string, value: string) => void;
  users: UserProfile[];
}

const OrderActionModal: React.FC<OrderActionModalProps> = ({
  isOpen,
  onClose,
  order,
  actionType,
  onConfirm,
  users,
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
    // console.log(order.id, selectedValue)
    await updateOrderSetails({
      orderId: order.id,
      deliveryPartner: selectedDeliveryPartner?.full_name,
      deliveryPartnerID: selectedDeliveryPartner?.id,
    });
  };

  const renderContent = () => {
    if (actionType === "assign") {
      const deliveryPartners = users.filter(
        (user) => user.role === "deliveryPartner",
      );
      return (
        <div>
          <label
            htmlFor="worker-select"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Assign Worker to Order {order?.id} (Customer: {order?.customer})
          </label>
          <select
            id="worker-select"
            value={selectedValue}
            onChange={(e) => setSelectedValue(e.target.value)}
            className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm"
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
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            Change Status for Order {order?.id} (Customer: {order?.customer})
          </label>
          <select
            id="status-select"
            value={selectedValue}
            onChange={(e) => setSelectedValue(e.target.value)}
            className="mt-1 block w-full rounded-md border border-gray-300 p-2 shadow-sm"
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
    <div className="bg-opacity-50 fixed inset-0 flex h-full w-full items-center justify-center overflow-y-auto bg-gray-600">
      <div className="w-full max-w-sm rounded-lg bg-white p-8 shadow-xl">
        <h3 className="mb-4 text-lg font-semibold text-gray-900">
          {actionType === "assign" ? "Assign Worker" : "Change Order Status"}
        </h3>
        {renderContent()}
        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="rounded-md border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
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
