"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Package,
  Clock,
  MapPin,
  Calendar,
  Truck,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { useProfileStore } from "../store/useProfileStore";
import { getOrderList } from "../services/orderService";
import { cancelOrder } from "../delivery-partner/services";
import { showNotification } from "../components/NotificationAlert";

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
  status:
  | "yetToPickUp"
  | "pickedUp"
  | "inTransit"
  | "outForDelivery"
  | "delivered"
  | "cancelled";
  receiver_address: string;
  user_id: string;
}

export default function YourOrdersPage() {
  const [activeTab, setActiveTab] = useState<"current" | "past">("current");
  const { authenticated }: any = useProfileStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const router = useRouter();

  const fetchOrders = async () => {
    await getOrderList().then((res) => setOrders(res.data || []));
  };

  useEffect(() => {
    if (authenticated) {
      fetchOrders();
    }
  }, [authenticated]);

  const filteredOrders = orders.filter((order) => {
    const orderDate = new Date(order.schedule_pickup_date);
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Normalize today's date to compare only date part

    if (activeTab === "current") {
      return orderDate >= today;
    } else {
      return orderDate < today;
    }
  });

  const getStatusLabel = (status: Order["status"]) => {
    switch (status) {
      case "yetToPickUp":
        return "Confirmed";
      case "pickedUp":
        return "Picked Up";
      case "inTransit":
        return "In Transit";
      case "outForDelivery":
        return "Out for Delivery";
      case "delivered":
        return "Delivered";
      case "cancelled":
        return "Cancelled";
      default:
        return status;
    }
  };

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "yetToPickUp":
        return "text-yellow-700 bg-yellow-50 border-yellow-100";
      case "pickedUp":
        return "text-purple-700 bg-purple-50 border-purple-100";
      case "inTransit":
        return "text-blue-700 bg-blue-50 border-blue-100";
      case "outForDelivery":
        return "text-orange-700 bg-orange-50 border-orange-100";
      case "delivered":
        return "text-green-700 bg-green-50 border-green-100";
      case "cancelled":
        return "text-red-700 bg-red-50 border-red-100";
      default:
        return "text-gray-700 bg-gray-50 border-gray-100";
    }
  };

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "yetToPickUp":
        return <Clock className="h-3.5 w-3.5" />;
      case "pickedUp":
        return <CheckCircle className="h-3.5 w-3.5" />;
      case "inTransit":
        return <Truck className="h-3.5 w-3.5" />;
      case "outForDelivery":
        return <MapPin className="h-3.5 w-3.5" />;
      case "delivered":
        return <CheckCircle className="h-3.5 w-3.5" />;
      case "cancelled":
        return <XCircle className="h-3.5 w-3.5" />;
      default:
        return null;
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    showNotification({
      type: "info",
      message: "Order cancellation request sent successfully",
    });
    await cancelOrder(orderId, "User cancelled order").then(() => {
      showNotification({
        type: "success",
        message: "Order cancelled successfully",
      });
      fetchOrders();
    });
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-12 text-gray-900 selection:bg-black selection:text-white">
      {/* Top Navbar
      // <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      //   <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
      //     <button
      //       onClick={() => router.push("/")}
      //       className="group flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-black"
      //     >
      //       <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
      //       Back to Home
      //     </button>
          
      //     <span className="text-sm font-semibold text-gray-400">
      //       Order History
      //     </span>
      //   </div>
      // </header> */}

      {/* Main Container */}
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Page Header */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-black">Your Deliveries</h1>
            <p className="mt-1 text-sm text-gray-500">Manage and track your active and past city shipments</p>
          </div>

          {/* Premium Pill Tabs */}
          <div className="inline-flex self-start rounded-2xl bg-gray-200/60 p-1.5 md:self-auto">
            <button
              onClick={() => setActiveTab("current")}
              className={`rounded-xl px-5 py-2 text-sm font-bold transition-all ${activeTab === "current"
                  ? "bg-white text-black shadow-sm"
                  : "text-gray-500 hover:text-black"
                }`}
            >
              Active Shipments
            </button>
            <button
              onClick={() => setActiveTab("past")}
              className={`rounded-xl px-5 py-2 text-sm font-bold transition-all ${activeTab === "past"
                  ? "bg-white text-black shadow-sm"
                  : "text-gray-500 hover:text-black"
                }`}
            >
              Past Deliveries
            </button>
          </div>
        </div>

        {/* Orders List / Empty State */}
        {filteredOrders.length === 0 ? (
          <div className="mx-auto mt-8 flex max-w-lg flex-col items-center rounded-3xl border border-gray-100 bg-white p-12 text-center shadow-sm">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 text-gray-400">
              <Package size={32} />
            </div>
            <h3 className="text-lg font-bold text-black">No deliveries found</h3>
            <p className="mt-1.5 max-w-xs text-sm text-gray-500">
              You do not have any {activeTab === "current" ? "active" : "past"} shipments booked.
            </p>
            <Link
              href="/"
              className="mt-6 rounded-2xl bg-black px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-gray-800 active:scale-[0.98]"
            >
              Book a Shipment
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredOrders.map((order) => {
              const statusColor = getStatusColor(order.status);
              const statusIcon = getStatusIcon(order.status);
              const pickupDate = new Date(order.schedule_pickup_date).toLocaleDateString("en-IN", {
                weekday: "short",
                day: "numeric",
                month: "short",
              });
              const creationTime = new Date(order.created_at).toLocaleTimeString("en-IN", {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
                timeZone: "Asia/Kolkata",
              });

              return (
                <div
                  key={order.id}
                  className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:border-black/5 hover:shadow-md"
                >
                  {/* Card Header Row */}
                  <div className="mb-4 flex flex-col justify-between gap-3 border-b border-gray-100 pb-4 md:flex-row md:items-center">
                    <div className="flex items-center gap-3">
                      <span className="text-base font-extrabold text-black">#{order.id}</span>
                      <span className="text-xs text-gray-400">•</span>
                      <span className="flex items-center gap-1 text-xs font-semibold text-gray-500">
                        <Calendar size={13} /> {pickupDate} at {creationTime}
                      </span>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${statusColor}`}
                    >
                      {statusIcon}
                      {getStatusLabel(order.status)}
                    </span>
                  </div>

                  {/* Card Body Grid */}
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-5">
                    {/* Route Details (Cols 1 to 3) */}
                    <div className="relative ml-3 space-y-5 border-l-2 border-dashed border-gray-100 pl-6 md:col-span-3">
                      {/* Pickup */}
                      <div className="relative">
                        <span className="absolute top-0.5 -left-[31px] flex h-4 w-4 items-center justify-center rounded-full bg-green-500 ring-4 ring-green-50" />
                        <div className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                          Pickup From
                          <span className="text-gray-500">({order.sender_name})</span>
                        </div>
                        <p className="mt-1 text-justify text-xs leading-5 font-semibold text-black">
                          {order.sender_address}
                        </p>
                      </div>

                      {/* Delivery */}
                      <div className="relative">
                        <span className="absolute top-0.5 -left-[31px] flex h-4 w-4 items-center justify-center rounded-full bg-red-500 ring-4 ring-red-50" />
                        <div className="flex items-center gap-1 text-[10px] font-bold tracking-wider text-gray-400 uppercase">
                          Deliver To
                          <span className="text-gray-500">({order.receiver_name})</span>
                        </div>
                        <p className="mt-1 text-justify text-xs leading-5 font-semibold text-black">
                          {order.receiver_address}
                        </p>
                      </div>
                    </div>

                    {/* Package Information (Cols 4 and 5) */}
                    <div className="flex flex-col justify-center space-y-3.5 rounded-2xl border border-gray-100/50 bg-gray-50/50 p-4 md:col-span-2">
                      <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                        <span>Package Type</span>
                        <span className="rounded-lg border border-gray-100 bg-white px-2.5 py-1 font-bold text-black">
                          {order.package_type}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                        <span>Declared Value</span>
                        <span className="font-bold text-black">
                          ₹{order.package_value || 0}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-semibold text-gray-500">
                        <span>Weight Range</span>
                        <span className="font-bold text-black">
                          {order.package_weight_category || "N/A"} kg
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions Footer */}
                  {order.status !== "cancelled" && order.status !== "delivered" && (
                    <div className="mt-6 flex flex-col justify-end gap-3 border-t border-gray-100 pt-4 sm:flex-row">
                      <Link
                        href={`/track-order?orderId=${order.id}`}
                        className="w-full rounded-xl bg-black px-6 py-2.5 text-center text-xs font-bold text-white shadow-md shadow-black/5 transition-all hover:bg-gray-800 hover:shadow-lg active:scale-[0.98] sm:w-auto"
                      >
                        Track Shipment
                      </Link>
                      {order.status === "yetToPickUp" && (
                        <button
                          onClick={() => handleCancelOrder(order.id)}
                          className="w-full rounded-xl border border-gray-200 bg-white px-6 py-2.5 text-xs font-bold text-gray-700 transition-all hover:border-red-100 hover:bg-red-50 hover:text-red-700 active:scale-[0.98] sm:w-auto"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
