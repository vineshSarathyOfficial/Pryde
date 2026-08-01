"use client";

import React, { useEffect, useMemo, useState } from "react";
import OrderList from "./components/OrderList";
import UserList from "./components/UserList";
import EarningsPanel from "./components/EarningsPanel";
import { OverviewChart } from "./components/OverviewChart";
import { useProfileStore } from "../store/useProfileStore";
import { useRouter } from "next/navigation";
import { getUsers, UserProfile } from "../services/userService";
import { getOrderList, OrderData } from "../services/orderService";
import { ZonesPanel } from "./components/ZonesPanel";

type AdminTab =
  | "overview"
  | "orders"
  | "users"
  | "partners"
  | "earnings"
  | "zones";
type ThemeMode = "light" | "dark";

const AdminDashboardPage = () => {
  const { authenticated, role, full_name, resetProfile } = useProfileStore();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState<string | null>(null);
  const [orders, setOrders] = useState<OrderData[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeChartMetric, setActiveChartMetric] = useState<"orders" | "earnings" | "users">("orders");

  useEffect(() => {
    const storedTheme =
      typeof window !== "undefined"
        ? window.localStorage.getItem("admin-theme")
        : null;
    if (storedTheme === "dark" || storedTheme === "light") {
      setTheme(storedTheme);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("admin-theme", theme);
    }
  }, [theme]);

  useEffect(() => {
    if (!authenticated) {
      router.push("/login");
      return;
    }
    if (role !== "admin") {
      router.push("/");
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
          setUsersError(result.error?.message || "Failed to fetch users");
        }
      } catch (err: any) {
        setUsersError(err.message || "An unexpected error occurred");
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
            amount: order.amount,
            packageValue: order.package_value,
            deliveryPartner: order.deliveryPartner || "Unassigned",
          }));
          setOrders(formattedOrders);
        } else {
          setOrdersError(result.error?.message || "Failed to fetch orders");
        }
      } catch (err: any) {
        setOrdersError(err.message || "An unexpected error occurred");
      } finally {
        setOrdersLoading(false);
      }
    };

    fetchUsersData();
    fetchOrdersData();
  }, [authenticated, role, router]);

  const totalOrders = orders.length;
  const completedOrders = useMemo(
    () => orders.filter((order) => order.status === "delivered").length,
    [orders],
  );
  const pendingOrders = totalOrders - completedOrders;

  const totalEarnings = useMemo(
    () =>
      orders.reduce(
        (sum, order) => sum + (order.amount ? Number(order.amount) : 0),
        0,
      ),
    [orders],
  );

  const completedEarnings = useMemo(
    () =>
      orders
        .filter((order) => order.status === "delivered")
        .reduce(
          (sum, order) => sum + (order.amount ? Number(order.amount) : 0),
          0,
        ),
    [orders],
  );

  const pendingEarnings = totalEarnings - completedEarnings;

  const deliveryPartners = useMemo(
    () => users.filter((user) => user.role === "delivery_partner"),
    [users],
  );

  if (!authenticated) {
    return null;
  }

  const isDark = theme === "dark";
  const handleSelectTab = (tab: AdminTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const handleLogout = () => {
    resetProfile();
    localStorage.removeItem("token");
    router.push("/");
  };

  return (
    <div
      className={
        isDark
          ? "min-h-screen bg-slate-950 text-slate-50"
          : "min-h-screen bg-slate-50 text-slate-900"
      }
    >
      <div className="flex min-h-screen">
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-black/40"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside
              className={
                isDark
                  ? "absolute top-0 left-0 h-full w-72 border-r border-slate-800 bg-slate-900 px-4 py-6"
                  : "absolute top-0 left-0 h-full w-72 border-r border-slate-200 bg-white px-4 py-6"
              }
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-sky-400 text-xs font-semibold text-white">
                    ADM
                  </div>
                  <div>
                    <p className="text-sm leading-tight font-semibold">
                      Admin Console
                    </p>
                    <p className="text-xs text-slate-400">Pryde Delivery</p>
                  </div>
                </div>
                <button
                  type="button"
                  className={
                    isDark
                      ? "rounded-lg bg-slate-800 px-2 py-1 text-xs text-slate-200"
                      : "rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-700"
                  }
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Close
                </button>
              </div>
              <nav className="mt-6 space-y-1 text-sm">
                <button
                  type="button"
                  onClick={() => handleSelectTab("overview")}
                  className={
                    activeTab === "overview"
                      ? "flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white"
                      : "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40"
                  }
                >
                  <span>Overview</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTab("orders")}
                  className={
                    activeTab === "orders"
                      ? "flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white"
                      : "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40"
                  }
                >
                  <span>Orders</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTab("users")}
                  className={
                    activeTab === "users"
                      ? "flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white"
                      : "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40"
                  }
                >
                  <span>Users</span>
                </button>
                {/* <button
                  type="button"
                  onClick={() => handleSelectTab('partners')}
                  className={
                    activeTab === 'partners'
                      ? 'flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white'
                      : 'flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40'
                  }
                >
                  <span>Delivery Partners</span>
                </button> */}
                <button
                  type="button"
                  onClick={() => handleSelectTab("earnings")}
                  className={
                    activeTab === "earnings"
                      ? "flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white"
                      : "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40"
                  }
                >
                  <span>Earnings</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTab("zones")}
                  className={
                    activeTab === "zones"
                      ? "flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white"
                      : "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40"
                  }
                >
                  <span>Zones</span>
                </button>
              </nav>
              <div className="mt-6 space-y-2 text-xs text-slate-400">
                <p>Logged in as</p>
                <p className="truncate text-sm font-semibold text-slate-200">
                  {full_name || "Admin"}
                </p>
              </div>
            </aside>
          </div>
        )}
        <aside
          className={
            isDark
              ? "hidden border-r border-slate-800 bg-slate-900/80 px-4 py-6 md:flex md:w-64 md:flex-col md:space-y-6"
              : "hidden border-r border-slate-200 bg-white/90 px-4 py-6 md:flex md:w-64 md:flex-col md:space-y-6"
          }
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-sky-400 text-xs font-semibold text-white">
                ADM
              </div>
              <div>
                <p className="text-sm leading-tight font-semibold">
                  Admin Console
                </p>
                <p className="text-xs text-slate-400">Pryde Delivery</p>
              </div>
            </div>
          </div>
          <nav className="mt-4 space-y-1 text-sm">
            <button
              type="button"
              onClick={() => handleSelectTab("overview")}
              className={
                activeTab === "overview"
                  ? "flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white"
                  : "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40"
              }
            >
              <span>Overview</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab("orders")}
              className={
                activeTab === "orders"
                  ? "flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white"
                  : "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40"
              }
            >
              <span>Orders</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab("users")}
              className={
                activeTab === "users"
                  ? "flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white"
                  : "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40"
              }
            >
              <span>Users</span>
            </button>
            {/* <button
              type="button"
              onClick={() => handleSelectTab('partners')}
              className={
                activeTab === 'partners'
                  ? 'flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white'
                  : 'flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40'
              }
            >
              <span>Delivery Partners</span>
            </button> */}
            <button
              type="button"
              onClick={() => handleSelectTab("earnings")}
              className={
                activeTab === "earnings"
                  ? "flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white"
                  : "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40"
              }
            >
              <span>Earnings</span>
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab("zones")}
              className={
                activeTab === "zones"
                  ? "flex w-full items-center justify-between rounded-xl bg-indigo-500/90 px-3 py-2 text-xs font-semibold text-white"
                  : "flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-medium text-slate-400 hover:bg-slate-800/40"
              }
            >
              <span>Zones</span>
            </button>
          </nav>
          <div className="mt-auto space-y-2 text-xs text-slate-400">
            <p>Logged in as</p>
            <p className="truncate text-sm font-semibold text-slate-200">
              {full_name || "Admin"}
            </p>
          </div>
        </aside>

        <div className="flex flex-1 flex-col">
          <header
            className={
              isDark
                ? "flex items-center justify-between border-b border-slate-800 bg-slate-900/90 px-4 py-3 md:px-6"
                : "flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 md:px-6"
            }
          >
            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 text-slate-300 md:hidden"
                onClick={() => setMobileMenuOpen(true)}
              >
                ☰
              </button>
              <div>
                <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                  Admin
                </p>
                <h1 className="text-lg leading-tight font-semibold">
                  {activeTab === "overview" && "Dashboard Overview"}
                  {activeTab === "orders" && "Orders Management"}
                  {activeTab === "users" && "Users Management"}
                  {activeTab === "partners" && "Delivery Partners"}
                  {activeTab === "earnings" && "Earnings & Collections"}
                  {activeTab === "zones" && "Zones & Partner Coverage"}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div
                className={
                  isDark
                    ? "hidden items-center gap-1 rounded-full bg-slate-800 px-3 py-1.5 text-xs text-slate-300 sm:flex"
                    : "hidden items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-600 sm:flex"
                }
              >
                <span>Search</span>
                <input
                  className={
                    isDark
                      ? "ml-1 w-40 bg-transparent text-xs text-slate-50 placeholder:text-slate-500 focus:outline-none"
                      : "ml-1 w-40 bg-transparent text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  }
                  placeholder="Orders, users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <button
                type="button"
                className={
                  isDark
                    ? "inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-xs text-slate-200"
                    : "inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-700"
                }
                onClick={() => setTheme(isDark ? "light" : "dark")}
              >
                {isDark ? "☀" : "☾"}
              </button>
              <button
                type="button"
                className={
                  isDark
                    ? "inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-xs text-slate-200"
                    : "inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-700"
                }
                onClick={() => setShowNotifications(true)}
              >
                •
              </button>
              <button
                type="button"
                className={
                  isDark
                    ? "inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-xs text-slate-200"
                    : "inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-xs text-slate-700"
                }
                onClick={handleLogout}
              >
                ↪
              </button>
            </div>
          </header>

          <main className="flex-1 px-4 py-4 md:px-6 md:py-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {/* 1. TOTAL ORDERS TILE */}
                  <div
                    onClick={() => setActiveChartMetric("orders")}
                    className={`rounded-2xl border p-4 cursor-pointer transition-all duration-300 hover:scale-[1.01] ${
                      activeChartMetric === "orders"
                        ? "bg-gradient-to-tr from-indigo-500 to-sky-500 text-white shadow-lg border-transparent"
                        : isDark
                        ? "border-slate-800 bg-slate-900/40 text-slate-100 hover:border-slate-700"
                        : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 shadow-sm"
                    }`}
                  >
                    <p className={`text-xs tracking-wide uppercase ${activeChartMetric === "orders" ? "text-indigo-100" : "text-slate-400"}`}>
                      Total Orders
                    </p>
                    <p className="mt-2 text-3xl font-bold">{totalOrders}</p>
                    <p className={`mt-1 text-xs ${activeChartMetric === "orders" ? "text-indigo-50" : "text-slate-400"}`}>
                      Completed {completedOrders} · Pending {pendingOrders}
                    </p>
                  </div>

                  {/* 2. TOTAL EARNINGS TILE */}
                  <div
                    onClick={() => setActiveChartMetric("earnings")}
                    className={`rounded-2xl border p-4 cursor-pointer transition-all duration-300 hover:scale-[1.01] ${
                      activeChartMetric === "earnings"
                        ? "bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-lg border-transparent"
                        : isDark
                        ? "border-slate-800 bg-slate-900/40 text-slate-100 hover:border-slate-700"
                        : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 shadow-sm"
                    }`}
                  >
                    <p className={`text-xs tracking-wide uppercase ${activeChartMetric === "earnings" ? "text-emerald-100" : "text-slate-400"}`}>
                      Total Earnings
                    </p>
                    <p className="mt-2 text-3xl font-bold">
                      ₹
                      {completedEarnings.toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                    <p className={`mt-1 text-xs ${activeChartMetric === "earnings" ? "text-emerald-50" : "text-slate-400"}`}>
                      Pending ₹
                      {pendingEarnings.toLocaleString("en-IN", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </p>
                  </div>

                  {/* 3. REGISTERED USERS TILE */}
                  <div
                    onClick={() => setActiveChartMetric("users")}
                    className={`rounded-2xl border p-4 cursor-pointer transition-all duration-300 hover:scale-[1.01] ${
                      activeChartMetric === "users"
                        ? "bg-gradient-to-tr from-purple-500 to-indigo-500 text-white shadow-lg border-transparent"
                        : isDark
                        ? "border-slate-800 bg-slate-900/40 text-slate-100 hover:border-slate-700"
                        : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 shadow-sm"
                    }`}
                  >
                    <p className={`text-xs tracking-wide uppercase ${activeChartMetric === "users" ? "text-purple-100" : "text-slate-400"}`}>
                      Registered Users
                    </p>
                    <p className="mt-2 text-3xl font-bold">{users.length}</p>
                    <p className={`mt-1 text-xs ${activeChartMetric === "users" ? "text-purple-50" : "text-slate-400"}`}>
                      Delivery partners {deliveryPartners.length}
                    </p>
                  </div>
                </div>

                <OverviewChart
                  orders={orders}
                  users={users}
                  activeMetric={activeChartMetric}
                  setActiveMetric={setActiveChartMetric}
                  isDark={isDark}
                />
              </div>
            )}

            {activeTab === "orders" && (
              <OrderList
                orders={orders}
                loading={ordersLoading}
                error={ordersError}
                users={users}
                searchQuery={searchQuery}
                isDark={isDark}
              />
            )}

            {activeTab === "users" && (
              <UserList
                users={users}
                loading={usersLoading}
                error={usersError}
                searchQuery={searchQuery}
                isDark={isDark}
              />
            )}

            {activeTab === "partners" && (
              <UserList
                users={deliveryPartners}
                loading={usersLoading}
                error={usersError}
                searchQuery={searchQuery}
                isDark={isDark}
              />
            )}

            {activeTab === "earnings" && (
              <EarningsPanel
                partners={deliveryPartners}
                orders={orders}
                isDark={isDark}
              />
            )}

            {activeTab === "zones" && (
              <ZonesPanel
                partners={deliveryPartners}
                orders={orders}
                isDark={isDark}
              />
            )}
          </main>
        </div>
      </div>

      {showNotifications && (
        <div className="fixed inset-0 z-50 flex items-start justify-end bg-black/40 pt-16 pr-4">
          <div
            className={
              isDark
                ? "w-full max-w-sm rounded-2xl bg-slate-900 p-4 shadow-2xl"
                : "w-full max-w-sm rounded-2xl bg-white p-4 shadow-2xl"
            }
          >
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold">Notifications</p>
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                Close
              </button>
            </div>
            <div className="space-y-2 text-xs">
              <div
                className={
                  isDark
                    ? "rounded-xl bg-slate-800 px-3 py-2 text-slate-200"
                    : "rounded-xl bg-slate-100 px-3 py-2 text-slate-800"
                }
              >
                <p className="font-semibold">System ready</p>
                <p className="text-[11px]">Admin dashboard UI updated.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
