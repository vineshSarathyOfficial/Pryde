import React from 'react';

interface MobileViewProps {
  order: {
    orderId: string;
    customerName: string;
    phone: string;
    payment: string;
  };
}

const MobileView: React.FC<MobileViewProps> = ({ order }) => {
  return (
    <div className="md:hidden">
      <div className="border p-4 rounded-lg">
        <div className="flex justify-between items-start mb-4">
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
        <div className="text-center border-y py-2 my-4">
          <p className="font-bold text-lg">Order Id: {order.orderId}</p>
        </div>
        <div className="flex justify-between mb-4">
          <div>
            <p className="font-bold">Sender Details:</p>
            <p>{order.customerName}</p>
            <p>45/3, 4th cross st., sasthiri colony</p>
            <p>chromepet, chennai - 600 044.</p>
            <p>Phone No: {order.phone}</p>
          </div>
          <div className="w-24 h-24 bg-gray-200 flex items-center justify-center">
            QR Code
          </div>
        </div>
        <div className="flex justify-between">
          <div className="w-24 h-24 bg-gray-200 flex items-center justify-center">
            QR Code
          </div>
          <div>
            <p className="font-bold">Receiver Details:</p>
            <p>MOHAN KUMAR</p>
            <p>131/5, 7th cross st., wireless road</p>
            <p>Tiruchirappalli - 620 007.</p>
            <p>Phone No: 7904451578</p>
          </div>
        </div>
        <div className="grid grid-cols-3 border-y mt-4">
          <div className="p-2 border-r">
            <p className="font-bold">Package Type</p>
            <p>Envelop/Pouch</p>
          </div>
          <div className="p-2 border-r">
            <p className="font-bold">Package Content</p>
            <p>Document</p>
          </div>
          <div className="p-2">
            <p className="font-bold">Order Value</p>
            <p>500</p>
          </div>
          <div className="p-2 border-r border-t">
            <p className="font-bold">Dimensions</p>
            <p>--</p>
          </div>
          <div className="p-2 border-r border-t">
            <p className="font-bold">Weight</p>
            <p>2 Kg</p>
          </div>
          <div className="p-2 border-t">
            <p className="font-bold">Amount</p>
            <p>{order.payment}</p>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <button className="w-full bg-black text-white py-3 rounded-lg font-bold text-lg">
          ₹ 110 Received
        </button>
        <button className="w-full bg-black text-white py-3 rounded-lg font-bold text-lg">
          Enter OTP
        </button>
        <button className="w-full bg-red-600 text-white py-3 rounded-lg font-bold text-lg">
          Cancel Order
        </button>
      </div>
    </div>
  );
};

export default MobileView;
