"use client"

import React, { useState } from 'react';
import { UserProfile } from '../../services/userService';
import { updateOrderSetails } from '@/app/services/orderService';

interface OrderActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: any; // Replace 'any' with a proper Order type later
  actionType: 'assign' | 'status';
  onConfirm: (orderId: string, value: string) => void;
  users: UserProfile[];
}

const OrderActionModal: React.FC<OrderActionModalProps> = ({ isOpen, onClose, order, actionType, onConfirm, users }) => {
  const [selectedValue, setSelectedValue] = useState('');

  if (!isOpen) return null;

  const handleConfirm = async() => {
    if (order && selectedValue) {
      onConfirm(order.id, selectedValue);
      setSelectedValue('');
      onClose();
    }
    const selectedDeliveryPartner = users.find(i => i.id === selectedValue)
    // console.log(order.id, selectedValue)
    await updateOrderSetails({
      orderId: order.id,
      deliveryPartner: selectedDeliveryPartner?.full_name,
      deliveryPartnerID: selectedDeliveryPartner?.id,
    })
    
  };

  const renderContent = () => {
    if (actionType === 'assign') {
      const deliveryPartners = users.filter(user => user.role === 'deliveryPartner');
      return (
        <div>
          <label htmlFor="worker-select" className="block text-sm font-medium text-gray-700 mb-2">
            Assign Worker to Order {order?.id} (Customer: {order?.customer})
          </label>
          <select
            id="worker-select"
            value={selectedValue}
            onChange={(e) => setSelectedValue(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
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
    } else if (actionType === 'status') {
      const statuses = ['Pending', 'Assigned', 'Picked Up', 'Delivered', 'Cancelled'];
      return (
        <div>
          <label htmlFor="status-select" className="block text-sm font-medium text-gray-700 mb-2">
            Change Status for Order {order?.id} (Customer: {order?.customer})
          </label>
          <select
            id="status-select"
            value={selectedValue}
            onChange={(e) => setSelectedValue(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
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
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-xl max-w-sm w-full">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          {actionType === 'assign' ? 'Assign Worker' : 'Change Order Status'}
        </h3>
        {renderContent()}
        <div className="mt-6 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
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
