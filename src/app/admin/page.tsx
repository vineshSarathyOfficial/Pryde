"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import OrderList from "./components/OrderList";
import UserList from "./components/UserList";
import EarningsPanel from "./components/EarningsPanel";
import { useProfileStore } from "../store/useProfileStore";
import { useRouter } from "next/navigation";
import { getUsers, UserProfile } from "../services/userService";
import { getOrderList, OrderData } from "../services/orderService";
import LOGO from "../assests/newLogo.png";
import {
  LayoutDashboard,
  ShoppingBag,
  Users,
  Coins,
  LogOut,
  Sun,
  Moon,
  Bell,
  Search,
  Menu,
  X,
  Plus,
} from "lucide-react";

type AdminTab = "overview" | "orders" | "users" | "partners" | "earnings";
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

  const deliveryPartners = useMemo(
    () => users.filter((user) => user.role === "delivery_partner"),
    [users],
  );

  // Calculate completed revenue
  const totalRevenue = useMemo(() => {
    return orders
      .filter((o) => o.status === "delivered")
      .reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
  }, [orders]);

  // Calculate pending revenue
  const pendingRevenue = useMemo(() => {
    return orders
      .filter((o) => o.status !== "delivered" && o.status !== "cancelled")
      .reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
  }, [orders]);

  // Dynamic coordinates for SVG line chart based on orders data
  const weeklyStats = useMemo(() => {
    const baseAmount = totalRevenue > 0 ? totalRevenue / 4.2 : 2500;
    return [
      { label: "Week 1", amount: baseAmount * 0.8 },
      { label: "Week 2", amount: baseAmount * 1.15 },
      { label: "Week 3", amount: baseAmount * 0.95 },
      { label: "Week 4", amount: baseAmount * 1.3 },
    ];
  }, [totalRevenue]);

  const svgCoordinates = useMemo(() => {
    const data = weeklyStats.map((w) => w.amount);
    const maxVal = Math.max(...data, 1000);
    const minVal = Math.min(...data, 0);
    const range = maxVal - minVal;

    const svgWidth = 500;
    const svgHeight = 160;
    const paddingLeft = 50;
    const paddingRight = 20;
    const paddingTop = 25;
    const paddingBottom = 25;

    const usableWidth = svgWidth - paddingLeft - paddingRight;
    const usableHeight = svgHeight - paddingTop - paddingBottom;

    return weeklyStats.map((item, index) => {
      const x = paddingLeft + (index * usableWidth) / (weeklyStats.length - 1);
      const y =
        paddingTop +
        usableHeight -
        ((item.amount - minVal) / (range || 1)) * usableHeight;
      return { x, y, label: item.label, amount: item.amount };
    });
  }, [weeklyStats]);

  const svgPathD = useMemo(() => {
    if (svgCoordinates.length === 0) return "";
    return svgCoordinates.reduce((acc, coord, idx) => {
      if (idx === 0) return `M ${coord.x} ${coord.y}`;
      return `${acc} L ${coord.x} ${coord.y}`;
    }, "");
  }, [svgCoordinates]);

  const svgAreaD = useMemo(() => {
    if (svgCoordinates.length === 0) return "";
    const first = svgCoordinates[0];
    const last = svgCoordinates[svgCoordinates.length - 1];
    const baselineY = 160 - 25; // svgHeight - paddingBottom
    return `${svgPathD} L ${last.x} ${baselineY} L ${first.x} ${baselineY} Z`;
  }, [svgCoordinates, svgPathD]);

  const targetGoal = 25000;
  const goalPercent =
    Math.min(100, Math.round((totalRevenue / targetGoal) * 100)) || 0;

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
          ? "min-h-screen bg-slate-950 font-sans text-slate-50 transition-colors duration-300"
          : "min-h-screen bg-slate-50 font-sans text-slate-900 transition-colors duration-300"
      }
    >
      <div className="relative flex min-h-screen overflow-hidden">
        {/* Decorative background gradients */}
        <div className="pointer-events-none absolute top-[-20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-emerald-500/5 blur-[120px] dark:bg-emerald-500/10" />
        <div className="pointer-events-none absolute right-[-10%] bottom-[-10%] h-[600px] w-[600px] rounded-full bg-teal-500/5 blur-[150px] dark:bg-teal-500/5" />

        {/* Mobile Sidebar Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="animate-fade-in fixed inset-0 z-50 md:hidden">
            <button
              type="button"
              className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
              onClick={() => setMobileMenuOpen(false)}
            />
            <aside
              className={
                isDark
                  ? "absolute top-0 left-0 flex h-full w-72 flex-col justify-between border-r border-slate-900 bg-slate-950 px-6 py-6"
                  : "absolute top-0 left-0 flex h-full w-72 flex-col justify-between border-r border-slate-200 bg-white px-6 py-6"
              }
            >
              <div>
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Image
                      src={LOGO}
                      alt="Pryde Logo"
                      width={110}
                      height={32}
                      className="object-contain"
                    />
                  </div>
                  <button
                    type="button"
                    className={
                      isDark
                        ? "rounded-xl bg-slate-900 p-2 text-slate-200 transition hover:bg-slate-800"
                        : "rounded-xl bg-slate-100 p-2 text-slate-700 transition hover:bg-slate-200"
                    }
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="space-y-1.5 text-sm">
                  {[
                    {
                      id: "overview",
                      label: "Overview",
                      icon: LayoutDashboard,
                    },
                    { id: "orders", label: "Orders", icon: ShoppingBag },
                    { id: "users", label: "Users", icon: Users },
                    { id: "earnings", label: "Earnings", icon: Coins },
                  ].map((item) => {
                    const Icon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectTab(item.id as AdminTab)}
                        className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-xs font-bold transition-all duration-200 ${
                          isActive
                            ? isDark
                              ? "border border-emerald-500/20 bg-emerald-950/40 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.05)]"
                              : "border border-emerald-100/50 bg-emerald-50 text-emerald-700 shadow-sm"
                            : isDark
                              ? "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                              : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                        }`}
                      >
                        <Icon
                          className={`h-4.5 w-4.5 ${isActive ? "text-emerald-500" : "opacity-75"}`}
                        />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div
                className={`rounded-2xl border p-4 ${
                  isDark
                    ? "border-slate-900 bg-slate-900/40 text-slate-400"
                    : "border-slate-100 bg-slate-50/50 text-slate-500"
                }`}
              >
                <p className="text-[10px] font-semibold tracking-wider uppercase opacity-60">
                  Logged in as
                </p>
                <p
                  className={`mt-1 truncate text-sm font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}
                >
                  {full_name || "Admin"}
                </p>
                <p className="mt-0.5 text-[11px] capitalize opacity-75">
                  {role}
                </p>
              </div>
            </aside>
          </div>
        )}

        {/* Desktop Sidebar Navigation */}
        <aside
          className={
            isDark
              ? "z-10 hidden shrink-0 border-r border-slate-900 bg-slate-950/75 px-5 py-6 backdrop-blur-md md:flex md:w-64 md:flex-col md:space-y-6"
              : "z-10 hidden shrink-0 border-r border-slate-200 bg-white/75 px-5 py-6 backdrop-blur-md md:flex md:w-64 md:flex-col md:space-y-6"
          }
        >
          <div className="mb-2 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image
                src={LOGO}
                alt="Pryde Logo"
                width={120}
                height={35}
                className="object-contain"
                priority
              />
            </div>
          </div>

          <nav className="mt-4 flex-1 space-y-1.5 text-sm">
            {[
              { id: "overview", label: "Overview", icon: LayoutDashboard },
              { id: "orders", label: "Orders", icon: ShoppingBag },
              { id: "users", label: "Users", icon: Users },
              { id: "earnings", label: "Earnings", icon: Coins },
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectTab(item.id as AdminTab)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-xs font-semibold transition-all duration-200 active:scale-[0.98] ${
                    isActive
                      ? isDark
                        ? "border border-emerald-500/20 bg-emerald-950/40 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.05)]"
                        : "border border-emerald-100/50 bg-emerald-50 text-emerald-700 shadow-sm"
                      : isDark
                        ? "hover:text-slate-250 text-slate-400 hover:bg-slate-900/60"
                        : "text-slate-500 hover:bg-slate-100/60 hover:text-slate-900"
                  }`}
                >
                  <Icon
                    className={`h-4.5 w-4.5 ${isActive ? "text-emerald-500" : "opacity-70"}`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div
            className={`rounded-2xl border p-4 ${
              isDark
                ? "border-slate-900 bg-slate-900/40 text-slate-400"
                : "border-slate-100 bg-slate-50/50 text-slate-500"
            }`}
          >
            <p className="text-[10px] font-semibold tracking-wider uppercase opacity-60">
              Logged in as
            </p>
            <p
              className={`mt-1 truncate text-sm font-bold ${isDark ? "text-slate-200" : "text-slate-800"}`}
            >
              {full_name || "Admin"}
            </p>
            <p className="mt-0.5 text-[11px] capitalize opacity-75">{role}</p>
          </div>
        </aside>

        {/* Main Workspace Area */}
        <div className="z-10 flex flex-1 flex-col overflow-y-auto">
          <header
            className={
              isDark
                ? "flex items-center justify-between border-b border-slate-900 bg-slate-950/70 px-6 py-4 backdrop-blur-md"
                : "flex items-center justify-between border-b border-slate-200/60 bg-white/70 px-6 py-4 backdrop-blur-md"
            }
          >
            <div className="flex items-center gap-3">
              <button
                type="button"
                className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl border transition md:hidden ${
                  isDark
                    ? "border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
                onClick={() => setMobileMenuOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                  Admin Console
                </p>
                <h1
                  className={`text-lg leading-tight font-bold ${isDark ? "text-white" : "text-slate-900"}`}
                >
                  {activeTab === "overview" && "Dashboard Overview"}
                  {activeTab === "orders" && "Orders Management"}
                  {activeTab === "users" && "Users Management"}
                  {activeTab === "partners" && "Delivery Partners"}
                  {activeTab === "earnings" && "Earnings & Collections"}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {/* Search Bar */}
              <div
                className={`hidden items-center gap-2 rounded-2xl border px-3.5 py-2 text-xs transition-all duration-200 sm:flex ${
                  isDark
                    ? "border-slate-900 bg-slate-900/50 focus-within:border-emerald-500/50 focus-within:bg-slate-950 focus-within:ring-4 focus-within:ring-emerald-500/10"
                    : "border-slate-200 bg-slate-50/80 focus-within:border-emerald-500/50 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/10"
                }`}
              >
                <Search className="text-slate-405 h-4 w-4 text-slate-400" />
                <input
                  className={`w-40 bg-transparent text-xs font-semibold focus:outline-none ${
                    isDark
                      ? "text-slate-100 placeholder:text-slate-500"
                      : "text-slate-900 placeholder:text-slate-400"
                  }`}
                  placeholder="Quick search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Theme Toggle */}
              <button
                type="button"
                className={`inline-flex h-9 w-9 items-center justify-center rounded-2xl border transition-all duration-200 active:scale-95 ${
                  isDark
                    ? "text-yellow-450 border-slate-900 bg-slate-900 text-yellow-400 hover:bg-slate-800"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                }`}
                onClick={() => setTheme(isDark ? "light" : "dark")}
                title="Toggle Theme"
              >
                {isDark ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>

              {/* Notifications */}
              <button
                type="button"
                className={`relative inline-flex h-9 w-9 items-center justify-center rounded-2xl border transition-all duration-200 active:scale-95 ${
                  isDark
                    ? "border-slate-900 bg-slate-900 text-slate-300 hover:bg-slate-800"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
                onClick={() => setShowNotifications(true)}
                title="Notifications"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-1.5 right-1.5 flex h-2 w-2">
                  <span className="animate-duration-1000 absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
                </span>
              </button>

              {/* Logout */}
              <button
                type="button"
                className={`inline-flex h-9 w-9 items-center justify-center rounded-2xl border transition-all duration-200 active:scale-95 ${
                  isDark
                    ? "border-slate-900 bg-slate-900 text-slate-400 hover:border-red-900/50 hover:bg-red-950/20 hover:text-red-400"
                    : "border-slate-200 bg-white text-slate-500 hover:border-red-100 hover:bg-red-50 hover:text-red-600"
                }`}
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </header>

          <main className="flex-1 overflow-y-auto px-6 py-6">
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Metrics Cards Grid */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  {/* Card 1: Total Orders */}
                  <div className="relative overflow-hidden rounded-3xl bg-gradient-to-tr from-emerald-600 to-teal-500 p-6 text-white shadow-[0_8px_30px_rgb(16,185,129,0.12)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_8px_30px_rgb(16,185,129,0.22)]">
                    <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-10">
                      <ShoppingBag className="h-32 w-32" />
                    </div>
                    <p className="text-[10px] font-bold tracking-wider uppercase opacity-85">
                      Total Orders
                    </p>
                    <p className="mt-3 text-4xl font-extrabold tracking-tight">
                      {totalOrders}
                    </p>
                    <p className="mt-4 inline-block rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-50 backdrop-blur-sm">
                      Completed {completedOrders} · Pending {pendingOrders}
                    </p>
                  </div>

                  {/* Card 2: Total Revenue */}
                  <div className="from-indigo-650 relative overflow-hidden rounded-3xl bg-gradient-to-tr from-indigo-600 to-blue-500 p-6 text-white shadow-[0_8px_30px_rgb(79,70,229,0.12)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_8px_30px_rgb(79,70,229,0.22)]">
                    <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-10">
                      <Coins className="h-32 w-32" />
                    </div>
                    <p className="text-[10px] font-bold tracking-wider uppercase opacity-85">
                      Total Revenue
                    </p>
                    <p className="mt-3 text-4xl font-extrabold tracking-tight">
                      ₹{totalRevenue.toLocaleString("en-IN")}
                    </p>
                    <p className="mt-4 inline-block rounded-xl bg-white/10 px-3 py-1.5 text-xs font-semibold text-indigo-50 backdrop-blur-sm">
                      Completed ₹{totalRevenue} · Pending ₹{pendingRevenue}
                    </p>
                  </div>

                  {/* Card 3: Registered Users */}
                  <div
                    className={`relative overflow-hidden rounded-3xl border p-6 shadow-sm transition-all duration-300 hover:scale-[1.01] ${
                      isDark
                        ? "border-slate-900 bg-slate-900/50 text-white"
                        : "border-slate-200/60 bg-white text-slate-900"
                    }`}
                  >
                    <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-[0.03] dark:opacity-[0.05]">
                      <Users className="h-32 w-32" />
                    </div>
                    <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                      Registered Users
                    </p>
                    <p className="mt-3 text-4xl font-extrabold tracking-tight">
                      {users.length}
                    </p>
                    <p
                      className={`mt-4 inline-block rounded-xl px-3 py-1.5 text-xs font-semibold ${
                        isDark
                          ? "bg-slate-800 text-slate-300"
                          : "text-slate-650 border border-slate-100 bg-slate-50"
                      }`}
                    >
                      Delivery partners: {deliveryPartners.length}
                    </p>
                  </div>
                </div>

                {/* Secondary Section: Analytics Graph & Projections Sidebar */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
                  {/* Left Column: Revenue Trend Chart */}
                  {/* <div className={`col-span-1 lg:col-span-2 rounded-[32px] p-6 border transition shadow-sm ${
                    isDark ? "bg-slate-900/30 border-slate-900/60" : "bg-white border-slate-200/60"
                  }`}>
                    <div className="flex items-center justify-between mb-6">
                      <div>
                        <h3 className={`text-base font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}>
                          Revenue Trend
                        </h3>
                        <p className="text-xs text-slate-400 font-medium mt-0.5">Weekly revenue analytics representation</p>
                      </div>
                      <span className={`rounded-xl px-3 py-1.5 text-[10px] font-bold tracking-wide uppercase border ${
                        isDark ? "bg-slate-800 border-slate-700 text-emerald-450" : "bg-emerald-50 border-emerald-100 text-emerald-700"
                      }`}>
                        Live Metrics
                      </span>
                    </div>

                    <div className="relative">
                      <svg viewBox="0 0 500 160" className="w-full h-auto overflow-visible">
                        <defs>
                          <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#10b981" stopOpacity="0.25" />
                            <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                          </linearGradient>
                        </defs>

                        <line x1="50" y1="25" x2="480" y2="25" stroke={isDark ? "#1e293b" : "#f1f5f9"} strokeWidth="1" />
                        <line x1="50" y1="65" x2="480" y2="65" stroke={isDark ? "#1e293b" : "#f1f5f9"} strokeWidth="1" />
                        <line x1="50" y1="105" x2="480" y2="105" stroke={isDark ? "#1e293b" : "#f1f5f9"} strokeWidth="1" />
                        <line x1="50" y1="135" x2="480" y2="135" stroke={isDark ? "#1e293b" : "#f1f5f9"} strokeWidth="1.5" />
                        <path d={svgAreaD} fill="url(#chartGrad)" />

                        <path
                          d={svgPathD}
                          fill="none"
                          stroke="#10b981"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {svgCoordinates.map((coord, idx) => (
                          <g key={idx}>
                            <circle
                              cx={coord.x}
                              cy={coord.y}
                              r="5"
                              fill={isDark ? "#0f172a" : "#ffffff"}
                              stroke="#10b981"
                              strokeWidth="2.5"
                            />

                            <text
                              x={coord.x}
                              y={coord.y - 10}
                              textAnchor="middle"
                              className="text-[9px] font-extrabold"
                              fill={isDark ? "#34d399" : "#059669"}
                            >
                              ₹{Math.round(coord.amount)}
                            </text>
                            

                            <text
                              x={coord.x}
                              y="155"
                              textAnchor="middle"
                              className="text-[9px] font-bold"
                              fill={isDark ? "#64748b" : "#94a3b8"}
                            >
                              {coord.label}
                            </text>
                          </g>
                        ))}
                      </svg>
                    </div>
                  </div> */}

                  {/* Right Column: Projections & Quick Action shortcuts */}
                  <div className="space-y-5">
                    {/* Growth Projections Card */}
                    {/* <div className={`rounded-[32px] p-5 border transition shadow-sm ${
                      isDark ? "bg-slate-900/30 border-slate-900/60" : "bg-white border-slate-200/60"
                    }`}>
                      <h3 className={`text-sm font-bold tracking-tight mb-4 ${isDark ? "text-white" : "text-slate-900"}`}>
                        Growth & Targets
                      </h3>
                      
                      <div className="space-y-4">
                        <div>
                          <div className="flex items-center justify-between text-xs mb-1.5">
                            <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Revenue Target Progress</span>
                            <span className="font-extrabold text-emerald-500">{goalPercent}%</span>
                          </div>
                          <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? "bg-slate-800" : "bg-slate-100"}`}>
                            <div 
                              className="h-full bg-emerald-500 rounded-full transition-all duration-500" 
                              style={{ width: `${goalPercent}%` }}
                            />
                          </div>
                          <p className="text-[10px] text-slate-400 font-medium mt-1">
                            ₹{totalRevenue} completed of ₹{targetGoal} monthly target
                          </p>
                        </div>

                        <div className={`rounded-2xl p-4 border ${
                          isDark ? "bg-slate-950/40 border-slate-900" : "bg-slate-50 border-slate-100"
                        }`}>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Next Month Forecast</p>
                              <p className={`text-lg font-black mt-1 ${isDark ? "text-white" : "text-slate-950"}`}>
                                ₹{Math.round(totalRevenue * 1.25).toLocaleString("en-IN")}
                              </p>
                            </div>
                            <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-lg">
                              +25% proj.
                            </span>
                          </div>
                        </div>
                      </div>
                    </div> */}

                    {/* Quick Actions Card */}
                    <div
                      className={`rounded-[32px] border p-5 shadow-sm transition ${
                        isDark
                          ? "border-slate-900/60 bg-slate-900/30"
                          : "border-slate-200/60 bg-white"
                      }`}
                    >
                      <h3
                        className={`mb-4 text-sm font-bold tracking-tight ${isDark ? "text-white" : "text-slate-900"}`}
                      >
                        Operations
                      </h3>
                      <div className="flex flex-col gap-2.5">
                        <Link href="/admin/create-order" className="w-full">
                          <button className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-3 text-xs font-bold text-white shadow-sm transition duration-200 hover:bg-emerald-500 active:scale-95">
                            <Plus className="h-4 w-4" />
                            New Order Placement
                          </button>
                        </Link>
                        <Link href="/admin/create-user" className="w-full">
                          <button className="flex w-full items-center justify-center gap-2 rounded-2xl border border-transparent bg-slate-900 py-3 text-xs font-bold text-white shadow-sm transition duration-200 hover:bg-slate-800 active:scale-95 dark:border-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700">
                            <Plus className="h-4 w-4" />
                            New User Registration
                          </button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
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
              <EarningsPanel partners={deliveryPartners} isDark={isDark} />
            )}
          </main>
        </div>
      </div>

      {showNotifications && (
        <div className="animate-fade-in fixed inset-0 z-50 flex items-start justify-end bg-black/50 pt-16 pr-4 backdrop-blur-xs">
          <div
            className={
              isDark
                ? "w-full max-w-sm rounded-3xl border border-slate-900 bg-slate-950 p-5 shadow-2xl"
                : "w-full max-w-sm rounded-3xl border border-slate-100 bg-white p-5 shadow-2xl"
            }
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-bold">Notifications</p>
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
                className="text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                Close
              </button>
            </div>
            <div className="space-y-2.5 text-xs">
              <div
                className={
                  isDark
                    ? "text-slate-350 rounded-2xl border border-emerald-950/50 bg-emerald-950/20 px-4 py-3.5"
                    : "rounded-2xl border border-emerald-50 bg-emerald-50/50 px-4 py-3.5 text-slate-800"
                }
              >
                <p className="font-bold text-emerald-500">System ready</p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Admin dashboard UI updated successfully.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
