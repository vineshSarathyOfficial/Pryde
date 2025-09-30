import React from 'react';

interface ShippingLabelPDFProps {
  order: {
    orderId: string;
    customerName: string;
    pickupLocation: string;
    dropoffLocation: string;
    phone: string;
    payment: string;
  };
}

const ShippingLabelPDF: React.FC<ShippingLabelPDFProps> = ({ order }) => {
  return (
    <div className="border p-4 rounded-lg w-[300px] h-[400px] flex flex-col justify-between">
      <div>
        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="font-bold text-sm">Delivered By:</p>
            <p className="text-xs">PRYDE DELIVERY</p>
            <p className="text-xs">F2L Logistics Pvt Ltd</p>
            <p className="text-xs">Chromepet, New colony,</p>
            <p className="text-xs">Chennai - 600 044.</p>
            <p className="text-xs">Phone No: 7904451578</p>
          </div>
          <img src="/logoPng.png" alt="Pryde Logo" className="w-16" />
        </div>
        <div className="text-center border-y py-2 my-4">
          <p className="font-bold text-lg">Order Id: {order.orderId}</p>
        </div>
        <div className="mb-4">
          <p className="font-bold text-sm">Sender Details:</p>
          <p className="text-xs">{order.customerName}</p>
          <p className="text-xs">45/3, 4th cross st., sasthiri colony</p>
          <p className="text-xs">chromepet, chennai - 600 044.</p>
          <p className="text-xs">Phone No: {order.phone}</p>
        </div>
        <div className="mb-4">
          <p className="font-bold text-sm">Receiver Details:</p>
          <p className="text-xs">MOHAN KUMAR</p>
          <p className="text-xs">131/5, 7th cross st., wireless road</p>
          <p className="text-xs">Tiruchirappalli - 620 007.</p>
          <p className="text-xs">Phone No: 7904451578</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 border-y py-2">
        <div>
          <p className="font-bold text-sm">Package Type</p>
          <p className="text-xs">Envelop/Pouch</p>
        </div>
        <div>
          <p className="font-bold text-sm">Package Content</p>
          <p className="text-xs">Document</p>
        </div>
        <div>
          <p className="font-bold text-sm">Dimensions</p>
          <p className="text-xs">--</p>
        </div>
        <div>
          <p className="font-bold text-sm">Weight</p>
          <p className="text-xs">2 Kg</p>
        </div>
      </div>
      <div className="text-center mt-4">
        <p className="font-bold text-lg">Amount</p>
        <p className="font-bold text-xl">{order.payment}</p>
      </div>
    </div>
  );
};

export default ShippingLabelPDF;
