'use client';
import React, { useEffect, useState } from 'react';
import OrderCard from './components/OrderCard';
import OrderDetail from './components/OrderDetail';
import { getOrderListbyPartnerId } from './services';
import { useProfileStore } from '../store/useProfileStore';


export interface order {
  id: string;
  created_at?: string;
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
  schedule_pickup_date?: string;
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

type DateFilter = 'all' | 'past' | 'today' | 'tomorrow' | 'dayAfterTomorrow';

const getStartOfDay = (date: Date) => {
  const normalizedDate = new Date(date);
  normalizedDate.setHours(0, 0, 0, 0);
  return normalizedDate;
};

const isSameDay = (leftDate: Date, rightDate: Date) =>
  getStartOfDay(leftDate).getTime() === getStartOfDay(rightDate).getTime();

const DeliveryPartnerPage = () => {
  const [selectedOrder, setSelectedOrder] = useState<order | null>(null);
  const [pickupOrders, setPickupOrders] = useState<order[]>([]);
  const [deliveryOrders, setDeliveryOrders] = useState<order[]>([]);
  const [pickUpTab, setPickUpTab] = useState(true);
  const [dateFilter, setDateFilter] = useState<DateFilter>('today');
  const { id } = useProfileStore();
  const fetchOrders = async () => {
    if (id) {
      const data = await getOrderListbyPartnerId(id);

      setPickupOrders(
        (data.pickup || []).sort((a: order, b: order) => {
          if (a.pickupZoneId && b.pickupZoneId) {
            return String(a.pickupZoneId).localeCompare(String(b.pickupZoneId));
          }
          return 0;
        })
      );
      setDeliveryOrders(
        (data.delivery || []).sort((a: order, b: order) => {
          if (a.deliveryZoneId && b.deliveryZoneId) {
            return String(a.deliveryZoneId).localeCompare(String(b.deliveryZoneId));
          }
          return 0;
        })
      );
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [id]);

  const ordersToDisplay = pickUpTab ? pickupOrders : deliveryOrders;
  const today = getStartOfDay(new Date());
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfterTomorrow = new Date(today);
  dayAfterTomorrow.setDate(today.getDate() + 2);

  const filteredOrders = ordersToDisplay.filter((order) => {
    if (dateFilter === 'all') {
      return true;
    }

    if (!order.schedule_pickup_date) {
      return false;
    }

    const orderDate = getStartOfDay(new Date(order.schedule_pickup_date));

    if (dateFilter === 'past') {
      return orderDate < today;
    }

    if (dateFilter === 'today') {
      return isSameDay(orderDate, today);
    }

    if (dateFilter === 'tomorrow') {
      return isSameDay(orderDate, tomorrow);
    }

    return isSameDay(orderDate, dayAfterTomorrow);
  });

  const filterOptions: { value: DateFilter; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'past', label: 'Past' },
    { value: 'today', label: 'Today' },
    { value: 'tomorrow', label: 'Tomorrow' },
    {
      value: 'dayAfterTomorrow',
      label: dayAfterTomorrow.toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
      }),
    },
  ];

  // Update selectedOrder when orders change
  useEffect(() => {
    if (selectedOrder) {
      const updatedOrder = filteredOrders.find(o => o.id === selectedOrder.id);
      if (updatedOrder) {
        setSelectedOrder(updatedOrder);
      } else {
        setSelectedOrder(null);
      }
    }
  }, [filteredOrders, selectedOrder]);

  return (
    <div className="p-4 font-sans bg-gray-50 min-h-screen">
      <div className="container mx-auto">
        <div className="md:flex md:justify-between md:items-center mb-6">
          <h1 className="text-2xl font-bold mb-4 md:mb-0">Orders</h1>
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
        <div className="mb-6 overflow-x-auto">
          <div className="inline-flex min-w-full rounded-2xl bg-gray-200 p-1">
            {filterOptions.map((option) => {
              const isActive = dateFilter === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setDateFilter(option.value)}
                  className={`flex-1 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-medium transition-colors ${isActive
                    ? 'bg-black text-white shadow-sm'
                    : 'text-gray-700 hover:bg-white/70'
                    }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {filteredOrders.map((order, index) => (
            <OrderCard
              key={order.id}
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
        {filteredOrders.length === 0 && (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center text-gray-500">
            No orders found for the selected date.
          </div>
        )}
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
