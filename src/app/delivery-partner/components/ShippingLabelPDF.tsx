import React from "react";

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
    <div className="flex h-[400px] w-[300px] flex-col justify-between rounded-lg border p-4">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold">Delivered By:</p>
            <p className="text-xs">PRYDE DELIVERY</p>
            <p className="text-xs">F2L Logistics Pvt Ltd</p>
            <p className="text-xs">Chromepet, New colony,</p>
            <p className="text-xs">Chennai - 600 044.</p>
            <p className="text-xs">Phone No: 7904451578</p>
          </div>
          <img src="/logoPng.png" alt="Pryde Logo" className="w-16" />
        </div>
        <div className="my-4 border-y py-2 text-center">
          <p className="text-lg font-bold">Order Id: {order.orderId}</p>
        </div>
        <div className="mb-4">
          <p className="text-sm font-bold">Sender Details:</p>
          <p className="text-xs">{order.customerName}</p>
          <p className="text-xs">45/3, 4th cross st., sasthiri colony</p>
          <p className="text-xs">chromepet, chennai - 600 044.</p>
          <p className="text-xs">Phone No: {order.phone}</p>
        </div>
        <div className="mb-4">
          <p className="text-sm font-bold">Receiver Details:</p>
          <p className="text-xs">MOHAN KUMAR</p>
          <p className="text-xs">131/5, 7th cross st., wireless road</p>
          <p className="text-xs">Tiruchirappalli - 620 007.</p>
          <p className="text-xs">Phone No: 7904451578</p>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 border-y py-2">
        <div>
          <p className="text-sm font-bold">Package Type</p>
          <p className="text-xs">Envelop/Pouch</p>
        </div>
        <div>
          <p className="text-sm font-bold">Package Content</p>
          <p className="text-xs">Document</p>
        </div>
        <div>
          <p className="text-sm font-bold">Dimensions</p>
          <p className="text-xs">--</p>
        </div>
        <div>
          <p className="text-sm font-bold">Weight</p>
          <p className="text-xs">2 Kg</p>
        </div>
      </div>
      <div className="mt-4 text-center">
        <p className="text-lg font-bold">Amount</p>
        <p className="text-xl font-bold">{order.payment}</p>
      </div>
    </div>
  );
};

export default ShippingLabelPDF;
