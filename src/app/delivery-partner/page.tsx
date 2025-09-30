'use client';
import React, { useState } from 'react';
import OrderCard from './components/OrderCard';
import Header from './components/Header';
import OrderDetail from './components/OrderDetail';

interface Order {
  orderId: string;
  customerName: string;
  pickupLocation: string;
  dropoffLocation: string;
  phone: string;
  payment: string;
  paymentColor: string;
  isFirst?: boolean;
}

const orders: Order[] = [
  {
    orderId: '324231',
    customerName: 'Mohamed Ibrahim',
    pickupLocation: 'Chromepet, Chennai',
    dropoffLocation: 'KK Nagar, Trichy',
    phone: '7904451578',
    payment: '₹110 COD',
    paymentColor: 'text-red-500',
    isFirst: true,
  },
  {
    orderId: '112312',
    customerName: 'Manoj Kumar',
    pickupLocation: 'Pallavaram, Chennai',
    dropoffLocation: 'Guntur, Trichy',
    phone: '8754321145',
    payment: 'PAID',
    paymentColor: 'text-green-500',
  },
];

const DeliveryPartnerPage = () => {
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <div className="p-4 font-sans bg-gray-50 min-h-screen">
      <div className="container mx-auto">
        <Header />
        <div className="md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {orders.map((order, index) => (
            <OrderCard
              key={order.orderId}
              order={order}
              index={index + 1}
              onClick={() => setSelectedOrder(order)}
            />
          ))}
        </div>
        {selectedOrder && (
          <OrderDetail
            order={selectedOrder}
            onClose={() => setSelectedOrder(null)}
          />
        )}
      </div>
    </div>
  );
};

export default DeliveryPartnerPage;
