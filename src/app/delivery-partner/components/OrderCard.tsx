import React from 'react';

interface OrderCardProps {
  order: {
    orderId: string;
    customerName: string;
    pickupLocation: string;
    dropoffLocation: string;
    phone: string;
    payment: string;
    paymentColor: string;
    isFirst?: boolean;
  };
  index: number;
  onClick: () => void;
}

const OrderCard: React.FC<OrderCardProps> = ({
  order,
  index,
  onClick,
}) => {
  const {
    orderId,
    customerName,
    pickupLocation,
    dropoffLocation,
    phone,
    payment,
    paymentColor,
    isFirst = false,
  } = order;

  const handleStartDelivery = () => {
    const url = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(pickupLocation)}&destination=${encodeURIComponent(dropoffLocation)}`;
    window.open(url, '_blank');
  };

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
          <h2 className="text-xl font-bold">{customerName}</h2>
          <div className="flex items-center my-2">
            <span className="text-green-500 mr-2">●</span>
            <p>{pickupLocation}</p>
          </div>
          <div className="flex items-center mb-2">
            <span className="text-red-500 mr-2">●</span>
            <p>{dropoffLocation}</p>
          </div>
          <div className="flex justify-between items-center mb-4">
            <p className="text-blue-500 font-bold text-lg">{phone}</p>
            <p className={`${paymentColor} font-bold`}>{payment}</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleStartDelivery();
            }}
            className="w-full bg-red-600 text-white py-3 rounded-lg font-bold text-lg"
          >
            Start Delivery
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderCard;
