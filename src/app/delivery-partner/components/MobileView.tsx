import React, { useState } from 'react';
import OTPInput from './OTPInput';
import { order } from '../page';
import { updateOrderStatus,completePickup, completeDelivery } from '../services';
import { sendOtp, verifyOtp } from '@/app/services/otpService';
import { showNotification } from '@/app/components/NotificationAlert';
import router from 'next/router';


const MobileView = ({ order, onClose, refetch, type }: { order: order; onClose: () => void; refetch: () => void; type: 'pickup' | 'delivery' }) => {
  const [showOtpInput, setShowOtpInput] = useState(false);
console.log(order)
  const handleStatusChange = async () => {
    await updateOrderStatus({...order,cash_collected:!order.cash_collected})
     refetch();
  };
  const handleOtpSubmit = async (otp: string) => {
    if (type === 'pickup') {
      await verifyOtp(Number(order.sender_phone), Number(otp), order.sender_name,true).then(async (res) => {
        if (res?.success) {
          showNotification({ message: 'Verification successful!', type: 'success' });
         const updateRes = await updateOrderStatus({...order,otp:{...order.otp,pickup:false}})
         refetch();
         if(updateRes?.success){
          setShowOtpInput(false);
         }
        }
      });
    } else if (type === 'delivery') {
      await verifyOtp(Number(order.receiver_phone), Number(otp), order.receiver_name,true).then(async (res) => {
        if (res?.success) {
          showNotification({ message: 'Verification successful!', type: 'success' });
          const updateRes =await updateOrderStatus({...order,otp:{...order.otp,delivery:false}})
          refetch();
          if(updateRes?.success){
            setShowOtpInput(false);
          }
        }
      });
    }
  };
  const handleCollectOrder = async () => {
    if(order.otp?.pickup){
      showNotification({ message: 'Please verify OTP first!', type: 'error' });
      return;
    }
    if(!order.cash_collected){
      showNotification({ message: 'Please collect cash first!', type: 'error' });
      return;
    }
   const res = await completePickup(order.id, order.pickupPartnerID)
    if(res?.success){
     refetch();
      showNotification({ message: 'Order Collected!', type: 'success' });
      onClose();
    }
  }
  const handleCompleteDelivery = async () => {
    if(order.otp?.delivery){
      showNotification({ message: 'Please verify OTP first!', type: 'error' });
      return;
    }
    const res = await completeDelivery(order.id, order.deliveryPartnerID)
    if(res?.success){
     refetch();
      showNotification({ message: 'Order Delivered!', type: 'success' });
      onClose();
    }
  } 
  return (
    <div className="md:hidden">
      <div className="border p-4 rounded-lg" id="pdf-content">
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
          <p className="font-bold text-lg">Order Id: {order.id}</p>
        </div>
        <div className="flex justify-between mb-4">
          <div>
            <p className="font-bold">Sender Details:</p>
            <p>{order.sender_name}</p>
            <p className="text-sm w-[200px]">{order.sender_address}</p>
            <p className="text-sm">Phone No: {order.sender_phone}</p>
          </div>
          <div className="w-24 h-24 bg-gray-200 flex items-center justify-center">
            Zone {order.pickupZoneId}
          </div>
        </div>
        <div className="flex justify-between">
          <div className="w-24 h-24 bg-gray-200 flex items-center justify-center">
            Zone {order.deliveryZoneId}
          </div>
          <div>
            <p className="font-bold">Receiver Details:</p>
            <p>{order.receiver_name}</p>
            <p className="text-sm w-[200px]">{order.receiver_address}</p>
            <p className="text-sm">Phone No: {order.receiver_phone}</p>
          </div>
        </div>
        <div className="grid grid-cols-3 border-y mt-4">
          <div className="p-2 border-r">
            <p className="font-bold">Package Type</p>
            <p className="text-sm">{order.package_type}</p>
          </div>
          <div className="p-2 border-r">
            <p className="font-bold">Package Content</p>
            <p className="text-sm">{order.package_contains}</p>
          </div>
          <div className="p-2">
            <p className="font-bold">Order Value</p>
            <p className="text-sm">{order.package_value}</p>
          </div>
          <div className="p-2 border-r border-t">
            <p className="font-bold">Dimensions</p>
            <p>--</p>
          </div>
          <div className="p-2 border-r border-t">
            <p className="font-bold">Weight</p>
            <p className="text-sm">{order.package_weight_category}</p>
          </div>
          <div className="p-2 border-t">
            <p className="font-bold">Amount</p>
            <p className="text-sm">₹ {order.amount}</p>
          </div>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {Boolean(order.cash_collected) ? <button className="w-full bg-green-600 text-white py-3 rounded-lg font-bold text-lg">
          Paid 
        </button>:
        <button className="w-full bg-black text-white py-3 rounded-lg font-bold text-lg" onClick={handleStatusChange}>
          {`Pay ₹ ${order.amount}`}
        </button>}

        {showOtpInput ? (
          <OTPInput
            onVerify={async (otp) => {
              await handleOtpSubmit(otp);
            }}
          />
        ) : (
          ((type === 'pickup' && order.otp?.pickup) || (type === 'delivery' && order.otp?.delivery))  && <button
            className="w-full bg-black text-white py-3 rounded-lg font-bold text-lg"
            onClick={() => {
              setShowOtpInput(true)
              sendOtp( type === 'pickup' ? order.sender_phone : order.receiver_phone)}}
          >
            Enter OTP
          </button>
        )}
        
        {type === 'pickup' && <button className="w-full bg-black text-white py-3 rounded-lg font-bold text-lg" onClick={handleCollectOrder}>
          Collect order
        </button>}
        {type === 'delivery' && <button className="w-full bg-black text-white py-3 rounded-lg font-bold text-lg" onClick={handleCompleteDelivery}>
          Deliver order
        </button>}
  
        <button className="w-full bg-red-600 text-white py-3 rounded-lg font-bold text-lg">
          Cancel Order
        </button>
      </div>
    </div>
  );
};

export default MobileView;
