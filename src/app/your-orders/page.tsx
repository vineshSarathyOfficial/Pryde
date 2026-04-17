'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Package, Clock, MapPin, Calendar, Truck, CheckCircle, XCircle } from 'lucide-react';
import { useProfileStore } from '../store/useProfileStore';
import { getOrderList } from '../services/orderService';
import { cancelOrder } from '../delivery-partner/services';
import { showNotification } from '../components/NotificationAlert';

interface Order {
  id: string;
  created_at: string;
  pickup_location: string;
  delivery_location: string;
  sender_name: string;
  sender_phone: string;
  sender_email: string | null;
  sender_address: string;
  receiver_name: string;
  receiver_phone: string;
  receiver_email: string | null;
  package_type: string;
  package_weight_category: string;
  package_weight: number;
  package_dimension_lwh: {
    width: number;
    height: number;
    length: number;
    weight: number;
  };
  package_dimension_ft: {
    feet: number;
    inch: number;
    weight: number;
  };
  package_measure_unit: string;
  package_contains: string;
  package_value: number;
  schedule_pickup_date: string;
  schedule_pickup_option: string;
  delivery_option: string;
  payment_method: string;
  transaction_id: string;
  status: 'yetToPickUp' | 'pickedUp' | 'inTransit' | 'outForDelivery' | 'delivered' | 'cancelled';
  receiver_address: string;
  user_id: string;
}

export default function YourOrdersPage() {
  const [activeTab, setActiveTab] = useState<'current' | 'past'>('current');
  const { authenticated }: any = useProfileStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const fetchOrders = async () => {
    await getOrderList().then((res) => setOrders(res.data || []))
  };
  useEffect(() => {
    if (authenticated) {
      fetchOrders();
    }
  }, [authenticated]);

  const filteredOrders = orders.filter(order => {
    const orderDate = new Date(order.schedule_pickup_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize today's date to compare only date part

    if (activeTab === 'current') {
      return orderDate >= today;
    } else {
      return orderDate < today;
    }
  });

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'yetToPickUp':
        return 'text-yellow-600 bg-yellow-100';
      case 'pickedUp':
        return 'text-purple-600 bg-purple-100';
      case 'inTransit':
        return 'text-blue-600 bg-blue-100';
      case 'outForDelivery':
        return 'text-orange-600 bg-orange-100';
      case 'delivered':
        return 'text-green-600 bg-green-100';
      case 'cancelled':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'yetToPickUp':
        return <Clock className="w-4 h-4" />;
      case 'pickedUp':
        return <CheckCircle className="w-4 h-4" />;
      case 'inTransit':
        return <Truck className="w-4 h-4" />;
      case 'outForDelivery':
        return <MapPin className="w-4 h-4" />;
      case 'delivered':
        return <CheckCircle className="w-4 h-4" />;
      case 'cancelled':
        return <XCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };
  const handleCancelOrder = async (orderId: string) => {
    showNotification({
      type: 'info',
      message: 'Order cancellation request sent successfully',
    })
    await cancelOrder(orderId, 'User cancelled order').then(() => {
      showNotification({
        type: 'success',
        message: 'Order cancelled successfully',
      })
      fetchOrders()
    }
  );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 text-center">Your Orders</h1>

        <div className="flex flex-col sm:flex-row justify-center mb-8">
          <button
            className={`flex-1 px-4 py-2 sm:px-6 sm:py-3 text-base sm:text-lg font-medium rounded-t-lg sm:rounded-l-lg sm:rounded-t-none transition-all duration-300 ${activeTab === 'current'
                ? 'bg-black text-white shadow-md'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            onClick={() => setActiveTab('current')}
          >
            Today Orders
          </button>
          <button
            className={`flex-1 px-4 py-2 sm:px-6 sm:py-3 text-base sm:text-lg font-medium rounded-b-lg sm:rounded-r-lg sm:rounded-b-none transition-all duration-300 ${activeTab === 'past'
                ? 'bg-black text-white shadow-md'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            onClick={() => setActiveTab('past')}
          >
            Past Orders
          </button>
        </div>

        {filteredOrders.length === 0 ? (
          <div className="bg-white p-6 sm:p-8 rounded-lg shadow-md text-center">
            <p className="text-lg sm:text-xl text-gray-600">No {activeTab} orders found.</p>
            <Link href="/" className="mt-4 inline-block bg-black-500 text-white px-5 py-2 sm:px-6 sm:py-3 rounded-full font-medium hover:bg-black-600 transition-colors duration-200 text-sm sm:text-base">
              Start a New Order
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map(order => (
              <div key={order.id} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2 sm:mb-0">Order ID: {order.id}</h2>
                  <span className={`px-3 py-1 rounded-full text-xs sm:text-sm font-medium flex items-center gap-1 ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)} {order.status.replace('-', ' ')}
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700 text-sm sm:text-base">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-black-500" />
                    <span>Pickup: {order.sender_address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-black-500" />
                    <span>Delivery: {order.receiver_address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-black-500" />
                    <span>Date: {new Date(order.schedule_pickup_date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-black-500" />
                    <span>Time: {new Date(order.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 sm:w-5 sm:h-5 text-black-500" />
                    <span>Package Type: {order.package_type}</span>
                  </div>
                </div>
                {order.status !== 'cancelled' && order.status !== 'delivered' && (
                 <div className="mt-6 flex flex-col sm:flex-row justify-end gap-3">
                  <Link href={`/track-order?orderId=${order.id}`} className="w-full sm:w-auto text-center bg-gray-200 text-gray-700 px-5 py-2 rounded-full font-medium hover:bg-gray-300 transition-colors duration-200 text-sm sm:text-base">
                    Track Order
                  </Link>
                  {order.status === 'yetToPickUp' && (
                    <button onClick={() => handleCancelOrder(order.id)} className="w-full sm:w-auto bg-black text-white px-5 py-2 rounded-full font-medium hover:bg-black-600 transition-colors duration-200 text-sm sm:text-base">
                      Cancel Order
                    </button>
                  )}
                </div>
                )}

              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
