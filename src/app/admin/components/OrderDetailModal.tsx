import React from 'react';
import { OrderData } from '../../services/orderService';

interface OrderDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: OrderData | null;
}

const OrderDetailModal: React.FC<OrderDetailModalProps> = ({ isOpen, onClose, order }) => {
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Order Details</h2>
        <div className="space-y-2 text-gray-700">
          <p><strong>Order ID:</strong> {order.id}</p>
          <p><strong>Customer Name:</strong> {order.sender_name}</p>
          <p><strong>Customer Phone:</strong> {order.sender_phone}</p>
          <p><strong>Sender Address:</strong> {order.sender_address}</p>
          <p><strong>Receiver Name:</strong> {order.receiver_name}</p>
          <p><strong>Receiver Phone:</strong> {order.receiver_phone}</p>
          <p><strong>Receiver Address:</strong> {order.receiver_address}</p>
          <p><strong>Package Type:</strong> {order.package_type}</p>
          <p><strong>Package Content:</strong> {order.package_contains}</p>
          <p><strong>Package Value:</strong> ${order.package_value}</p>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Delivery Partner:</strong> {order.deliveryPartner || 'Unassigned'}</p>
        </div>
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetailModal;
