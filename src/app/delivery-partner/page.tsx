'use client';
import React, { useEffect, useState } from 'react';
import OrderCard from './components/OrderCard';
import Header from './components/Header';
import OrderDetail from './components/OrderDetail';
import { getOrderListbyPartnerId } from './services';
import { useProfileStore } from '../store/useProfileStore';


export interface order {
  id: string;
  sender_name: string;
  sender_address: string;
  receiver_address: string;
  sender_phone: string;
  receiver_phone: string;
  payment: string;
  paymentColor: string;
  isFirst?: boolean;
  receiver_name: string;
  package_value: number;
  package_weight_category: string;
  package_contains: string;
  package_type: string;
  amount: number;
  payment_method: string;
  cash_collected: boolean;
  otp?: {
    pickup?: boolean;
    delivery?: boolean;
  };
  deliveryZoneId?: string;
  pickupZoneId?: string;
  pickup_location?: string;
  status?: string;
  pickupPartnerID: string;
  delivery_location: string;
  deliveryPartnerID: string;
  need_cover?: boolean;
};

const DeliveryPartnerPage = () => {
  const [selectedOrder, setSelectedOrder] = useState<order | null>(null);
  const [pickupOrders, setPickupOrders] = useState<order[]>([]);
  const [deliveryOrders, setDeliveryOrders] = useState<order[]>([]);
  const [pickUpTab, setPickUpTab] = useState(true);
  const { id } = useProfileStore();
  const fetchOrders = async () => {
    if (id) {
      const data = await getOrderListbyPartnerId(id);
      setPickupOrders(data.pickup || []);
      setDeliveryOrders(data.delivery || []);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [id]);

  const ordersToDisplay = pickUpTab ? pickupOrders : deliveryOrders;
  // console.log(pickupOrders)

  // Update selectedOrder when orders change
  useEffect(() => {
    if (selectedOrder) {
      const updatedOrder = ordersToDisplay.find(o => o.id === selectedOrder.id);
      if (updatedOrder) {
        setSelectedOrder(updatedOrder);
      }
    }
  }, [ordersToDisplay]);

  return (
    <div className="p-4 font-sans bg-gray-50 min-h-screen">
      <div className="container mx-auto">
        <div className="md:flex md:justify-between md:items-center mb-6">
          <h1 className="text-2xl font-bold mb-4 md:mb-0"> Today's Orders </h1>
          <div className="flex justify-around md:justify-end md:space-x-4">

            {/* Pickup Tab */}
            <div
              className={`rounded-lg p-4 text-center w-40 cursor-pointer ${pickUpTab ? "bg-black text-white" : "bg-gray-200 text-black"
                }`}
              onClick={() => setPickUpTab(true)}   // FIXED
            >
              <p className="text-lg">Pickup</p>
              <p className="text-3xl font-bold">{pickupOrders.length}</p>
            </div>

            {/* Delivery Tab */}
            <div
              className={`rounded-lg p-4 text-center w-40 cursor-pointer ${!pickUpTab ? "bg-black text-white" : "bg-gray-200 text-black"
                }`}
              onClick={() => setPickUpTab(false)}  // FIXED
            >
              <p className="text-lg">Delivery</p>
              <p className="text-3xl font-bold">{deliveryOrders.length}</p>
            </div>

          </div>

        </div>
        <div className="md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {ordersToDisplay.map((order, index) => (
            <OrderCard
              key={JSON.stringify(order) + index}
              order={{
                ...order,
                orderId: order.id,
                phone: pickUpTab ? order.sender_phone : order.receiver_phone,
              }}
              index={index + 1}
              onClick={() => setSelectedOrder(order)}
              type={pickUpTab ? 'pickup' : 'delivery'}
              id={id || ''}
              refetch={fetchOrders}
            />
          ))}
        </div>
        {selectedOrder && (
          <OrderDetail
            order={selectedOrder}
            refetch={fetchOrders}
            onClose={() => setSelectedOrder(null)}
            type={pickUpTab ? 'pickup' : 'delivery'}
          />
        )}
      </div>
    </div>
  );
};

export default DeliveryPartnerPage;
