import React from "react";
import QRCode from "qrcode";
import Image from "next/image";

interface DesktopViewProps {
  order: {
    orderId: string;
    customerName: string;
    phone: string;
    payment: string;
  };
}

const DesktopView: React.FC<DesktopViewProps> = ({ order }) => {
  const [senderQR, setSenderQR] = React.useState<string | null>(null);
  const [receiverQR, setReceiverQR] = React.useState<string | null>(null);

  React.useEffect(() => {
    const generateQR = async () => {
      setSenderQR(
        await QRCode.toDataURL(`${order.customerName}, ${order.phone}`),
      );
      setReceiverQR(
        await QRCode.toDataURL(`${order.customerName}, ${order.phone}`),
      );
    };
    generateQR();
  }, [order]);
  return (
    <div className="hidden rounded-lg border p-4 md:block">
      <div className="mb-4 flex items-start justify-between">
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
      <div className="my-4 border-y py-2 text-center">
        <p className="text-lg font-bold">Order Id: {order.orderId}</p>
      </div>
      <div className="mb-4 flex justify-between">
        <div>
          <p className="font-bold">Sender Details:</p>
          <p>{order.customerName}</p>
          <p>45/3, 4th cross st., sasthiri colony</p>
          <p>chromepet, chennai - 600 044.</p>
          <p>Phone No: {order.phone}</p>
        </div>
        <div className="flex h-24 w-24 items-center justify-center bg-gray-200">
          {senderQR && (
            <Image src={senderQR} alt="Sender QR Code" width={96} height={96} />
          )}
        </div>
      </div>
      <div className="flex justify-between">
        <div className="flex h-24 w-24 items-center justify-center bg-gray-200">
          {receiverQR && (
            <Image
              src={receiverQR}
              alt="Receiver QR Code"
              width={96}
              height={96}
            />
          )}
        </div>
        <div>
          <p className="font-bold">Receiver Details:</p>
          <p>{order.customerName}</p>
          <p>131/5, 7th cross st., wireless road</p>
          <p>Tiruchirappalli - 620 007.</p>
          <p>Phone No: {order.phone}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 border-y">
        <div className="border-r p-2">
          <p className="font-bold">Package Type</p>
          <p>Envelop/Pouch</p>
        </div>
        <div className="border-r p-2">
          <p className="font-bold">Package Content</p>
          <p>Document</p>
        </div>
        <div className="p-2">
          <p className="font-bold">Order Value</p>
          <p>500</p>
        </div>
        <div className="border-t border-r p-2">
          <p className="font-bold">Dimensions</p>
          <p>--</p>
        </div>
        <div className="border-t border-r p-2">
          <p className="font-bold">Weight</p>
          <p>2 Kg</p>
        </div>
        <div className="border-t p-2">
          <p className="font-bold">Amount</p>
          <p>{order.payment}</p>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <button className="w-full rounded-lg bg-black py-3 text-lg font-bold text-white">
          ₹ 110 Received
        </button>
        <button className="w-full rounded-lg bg-black py-3 text-lg font-bold text-white">
          Enter OTP
        </button>
        <button className="w-full rounded-lg bg-red-600 py-3 text-lg font-bold text-white">
          Cancel Order
        </button>
      </div>
    </div>
  );
};

export default DesktopView;
