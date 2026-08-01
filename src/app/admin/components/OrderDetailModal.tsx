import React from "react";
import { OrderData } from "../../services/orderService";

interface OrderDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: OrderData | null;
}

const OrderDetailModal: React.FC<OrderDetailModalProps> = ({
  isOpen,
  onClose,
  order,
}) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm md:items-center">
      {/* Modal */}
      <div className="max-h-[92vh] w-full overflow-hidden rounded-t-3xl bg-white shadow-2xl md:max-w-2xl md:rounded-3xl">
        {/* Header */}
        <div className="sticky top-0 z-10 border-b border-gray-100 bg-white px-5 py-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                Order Details
              </p>

              <h2 className="mt-1 text-2xl font-bold text-black">
                #{order.id}
              </h2>
            </div>

            {/* Status */}
            <div
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                order.status === "delivered"
                  ? "bg-emerald-50 text-emerald-700"
                  : order.status === "cancelled"
                    ? "bg-red-50 text-red-700"
                    : "bg-yellow-50 text-yellow-700"
              }`}
            >
              {order.status}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="max-h-[70vh] overflow-y-auto px-5 py-5">
          <div className="space-y-5">
            {/* Sender */}
            <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-black">Sender</h3>

                <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  Pickup
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Name
                  </p>

                  <p className="mt-1 text-sm font-medium text-black">
                    {order.sender_name}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Phone
                  </p>

                  <a
                    href={`tel:${order.sender_phone}`}
                    className="mt-1 block text-sm font-medium text-blue-600"
                  >
                    {order.sender_phone}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Address
                  </p>

                  <p className="mt-1 text-sm text-gray-700">
                    {order.sender_address}
                  </p>
                </div>
              </div>
            </div>

            {/* Receiver */}
            <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-black">Receiver</h3>

                <div className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  Delivery
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div>
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Name
                  </p>

                  <p className="mt-1 text-sm font-medium text-black">
                    {order.receiver_name}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Phone
                  </p>

                  <a
                    href={`tel:${order.receiver_phone}`}
                    className="mt-1 block text-sm font-medium text-blue-600"
                  >
                    {order.receiver_phone}
                  </a>
                </div>

                <div>
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Address
                  </p>

                  <p className="mt-1 text-sm text-gray-700">
                    {order.receiver_address}
                  </p>
                </div>
              </div>
            </div>

            {/* Package */}
            <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
              <h3 className="text-lg font-bold text-black">
                Package Information
              </h3>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-gray-50 p-3">
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Type
                  </p>

                  <p className="mt-1 text-sm font-semibold text-black">
                    {order.package_type}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-3">
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Value
                  </p>

                  <p className="mt-1 text-sm font-semibold text-black">
                    ₹{order.package_value}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-3">
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Weight
                  </p>

                  <p className="mt-1 text-sm font-semibold text-black">
                    {order.package_weight_category} kg
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-3">
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Secured
                  </p>

                  <p className="mt-1 text-sm font-semibold text-black">
                    {order.isSecured ? "Yes" : "No"}
                  </p>
                </div>
                <div className="rounded-2xl bg-gray-50 p-3">
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Premium opted
                  </p>

                  <p className="mt-1 text-sm font-semibold text-black">
                    {order.package_contains.includes("Premium") ? "Yes" : "No"}
                  </p>
                </div>

                <div className="rounded-2xl bg-gray-50 p-3">
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Cover Option
                  </p>

                  <p className="mt-1 text-sm font-semibold text-black">
                    {order.need_cover
                      ? order.cover_options || "Yes (Standard)"
                      : "No"}
                  </p>
                </div>

                <div className="col-span-2 rounded-2xl bg-gray-50 p-3">
                  <p className="text-xs font-semibold tracking-wide text-gray-400 uppercase">
                    Package Content
                  </p>

                  <p className="mt-1 text-sm font-semibold text-black">
                    {order.package_contains}
                  </p>
                </div>
              </div>
            </div>

            {/* Delivery Partner */}
            <div className="rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
              <h3 className="text-lg font-bold text-black">Delivery Partner</h3>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-gray-50 p-4">
                <div>
                  <p className="text-sm font-semibold text-black">
                    {order.deliveryPartner || "Unassigned"}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">Assigned Partner</p>
                </div>

                <div className="rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
                  Active
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 border-t border-gray-100 bg-white p-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="flex-1 rounded-2xl bg-black py-3 text-sm font-semibold text-white shadow-sm transition active:scale-[0.98]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailModal;
