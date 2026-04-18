import React, { useState } from 'react';
import { startDelivery, startPickup, handoff } from '../services';
import { showNotification } from '@/app/components/NotificationAlert';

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
  };
  index: number;
  onClick: () => void;
}

const OrderCard: React.FC<OrderCardProps & { type: 'pickup' | 'delivery' } & { id: string } & { refetch: () => void }> = ({
  order,
  index,
  onClick,
  type,
  id,
  refetch,
}) => {
  const [loading, setLoading] = useState(false);
  const {
    orderId,
    sender_name,
    sender_address,
    receiver_address,
    phone,
    payment,
    paymentColor,
    isFirst = false,
  } = order;
  const handleStartDelivery = async () => {
    setLoading(true);
    try {
      // debugger
      if(type === 'delivery') {
        if(order.status == 'outForDelivery') {
          window.open(order.delivery_location, '_blank');
          return;
        }
        const res = await startDelivery(orderId, id);
        if (res.success) {
          refetch();
          showNotification({ message: 'Delivery started!', type: 'success' });
          window.open(order.delivery_location, '_blank');
        }
      }else{
      if(order.status == 'pickingUp') {
         window.open(order.pickup_location, '_blank');
        return;
      }
      const res = await startPickup(orderId, id);
      if (res.success) {
        refetch();
        showNotification({ message: 'Pickup started!', type: 'success' });
        window.open(order.pickup_location, '_blank');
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
      showNotification({ message: res.message, type: 'success' });
    }
  } finally {
    setLoading(false);
  }
}
  return (
    <div className="mb-4 cursor-pointer" onClick={onClick}>
      <p className="text-gray-500 mb-1">Order Id: {orderId}</p>
      <div className="bg-white rounded-lg p-4 shadow-md flex">
        <div className="flex flex-col items-center mr-4">
          <div className={`w-6 h-6 ${isFirst ? 'bg-green-500' : 'bg-red-500'} rounded-full flex items-center justify-center text-white font-bold`}>
            {index}
          </div>
          <div className="w-px h-full bg-gray-300"></div>
        </div>
        <div className="flex-grow">
          <h2 className="text-xl font-bold">{sender_name} {}</h2>
          <div className="flex items-center my-2">
            <span className="text-green-500 mr-2">●</span>
            <p>{sender_address}</p>
          </div>
          <div className="flex items-center mb-2">
            <span className="text-red-500 mr-2">●</span>
            <p>{receiver_address}</p>
          </div>
          <div className="flex justify-between items-center mb-4">
            <a href={`tel:${phone}`} className="text-blue-500 font-bold text-lg">{phone}</a>
            <p className={`${paymentColor} font-bold`}>{payment}</p>
          </div>
          {order.status === 'delivered' ? <button className="w-full bg-green-600 text-white py-3 rounded-lg font-bold text-lg">Delivered</button> : 
            <button
            onClick={(e) => {
               e.stopPropagation();
              if(order.status === 'pickedUp' && type === 'delivery') {
                    handleCollectOrder()
                return;
              }
              handleStartDelivery();
            }}
            disabled={loading}
            className="w-full bg-red-600 text-white py-3 rounded-lg font-bold text-lg disabled:opacity-50"
          >
            {loading ? 'Loading...' : type === 'pickup' ? 'Start Pickup' : order.status === 'pickedUp' ? 'Collect order' : 'Start Delivery'}
          </button>}
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
