"use client"

import React,{useEffect, useState} from 'react';
import Link from 'next/link';
import OrderList from './components/OrderList';
import UserList from './components/UserList'; // Import the new UserList component
import { useProfileStore } from '../store/useProfileStore';
import { useRouter } from 'next/navigation';
import { getUsers, UserProfile } from '../services/userService';
import { getOrderList, OrderData } from '../services/orderService';
import ShippingLabelPDF from './components/ShippingInvoice';

const AdminDashboardPage = () => {
  const { id, authenticated, role } = useProfileStore();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('orders'); // State to manage active tab
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState<string | null>(null);

  const [orders, setOrders] = useState<OrderData[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  useEffect(() => {
    if (!authenticated) {
      router.push('/login');
      return;
    }
    if (role !== 'admin') {
      router.push('/');
      return;
    }

    const fetchUsersData = async () => {
      setUsersLoading(true);
      setUsersError(null);
      try {
        const result = await getUsers();
        if (result.data) {
          setUsers(result.data);
        } else {
          setUsersError(result.error?.message || 'Failed to fetch users');
        }
      } catch (err: any) {
        setUsersError(err.message || 'An unexpected error occurred');
      } finally {
        setUsersLoading(false);
      }
    };

    const fetchOrdersData = async () => {
      setOrdersLoading(true);
      setOrdersError(null);
      try {
        const result = await getOrderList();
        if (result.success && result.data) {
          const formattedOrders = result.data.map((order: OrderData) => ({
            ...order,
            customer: order.sender_name,
            amount: order.package_value,
            deliveryPartner: order.deliveryPartner || 'Unassigned',
          }));
          setOrders(formattedOrders);
        } else {
          setOrdersError(result.error?.message || 'Failed to fetch orders');
        }
      } catch (err: any) {
        setOrdersError(err.message || 'An unexpected error occurred');
      } finally {
        setOrdersLoading(false);
      }
    };

    fetchUsersData();
    fetchOrdersData();
  }, [authenticated, role, router]);

  if (!authenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Placeholder for dashboard widgets */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Orders Overview</h2>
          <p className="text-gray-600">Total orders: 120</p>
          <p className="text-gray-600">Pending orders: 15</p>
          <p className="text-gray-600">Completed orders: 100</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Workers Status</h2>
          <p className="text-gray-600">Active workers: 8</p>
          <p className="text-gray-600">On-duty: 5</p>
          <p className="text-gray-600">Available: 3</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">Quick Actions</h2>
          <Link href="/admin/create-order">
            <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 mr-2">
              Create New Order
            </button>
          </Link>
          <Link href="/admin/create-user">
            <button className="bg-purple-500 text-white px-4 py-2 rounded-md hover:bg-purple-600 mr-2">
              Create New User
            </button>
          </Link>
          <button className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">Manage Workers</button>
        </div>
      </div>

      {/* Tabs for Orders and Users */}
      <div className="mt-8">
        <div className="sm:hidden">
          <label htmlFor="tabs" className="sr-only">
            Select a tab
          </label>
          <select
            id="tabs"
            name="tabs"
            className="block w-full rounded-md border-gray-300 focus:border-indigo-500 focus:ring-indigo-500"
            value={activeTab}
            onChange={(e) => setActiveTab(e.target.value)}
          >
            <option value="orders">Orders</option>
            <option value="users">Users</option>
          </select>
        </div>
        <div className="hidden sm:block">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('orders')}
              className={`${
                activeTab === 'orders'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              } whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium`}
            >
              Orders
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`${
                activeTab === 'users'
                  ? 'border-indigo-500 text-indigo-600'
                  : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
              } whitespace-nowrap border-b-2 py-4 px-1 text-sm font-medium`}
            >
              Users
            </button>
          </nav>
        </div>
      </div>

      {/* Content based on active tab */}
      <div className="mt-8">
        {activeTab === 'orders' && <OrderList orders={orders} loading={ordersLoading} error={ordersError} users={users} />}
        {activeTab === 'users' && <UserList users={users} loading={usersLoading} error={usersError} />}
      </div>
      {/* <ShippingLabelPDF
  orderId="324231"
  sender={{
    name: "MOHAMED IBRAHIM",
    address: "45/3, 4th cross st., sasthiri colony\nchromepet, chennai - 600 044.",
    phone: "7904451578"
  }}
  receiver={{
    name: "MOHAN KUMAR",
    address: "131/5, 7th cross st., wireless road\nTiruchirappalli - 620 007.",
    phone: "7904451578"
  }}
  packageType="Envelop/Pouch"
  packageContent="Document"
  orderValue={500}
  weight="2 Kg"
  amount="Rs 110 COD"
/> */}

    </div>
  );
};

export default AdminDashboardPage;
