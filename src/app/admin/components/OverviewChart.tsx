"use client";

import React, { useMemo, useState, useRef } from "react";

interface OrderData {
  id: string;
  status: string;
  amount?: number;
  created_at?: Date | string;
}

interface UserData {
  id: string;
  created_at?: Date | string;
}

interface OverviewChartProps {
  orders: OrderData[];
  users: UserData[];
  activeMetric: "orders" | "earnings" | "users";
  setActiveMetric: (metric: "orders" | "earnings" | "users") => void;
  isDark: boolean;
}

type FilterOption = "today" | "this_week" | "this_month" | "last_6months" | "all";
type ChartType = "line" | "bar";

interface Point {
  x: number;
  y: number;
}

export const OverviewChart: React.FC<OverviewChartProps> = ({
  orders,
  users,
  activeMetric,
  setActiveMetric,
  isDark,
}) => {
  const [filter, setFilter] = useState<FilterOption>("this_week");
  const [chartType, setChartType] = useState<ChartType>("line");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Grouping logic based on filter for orders, earnings, and users registrations
  const chartData = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentDay = now.getDate();

    let buckets: { label: string; orders: number; earnings: number; users: number; rawDateRange?: string }[] = [];

    // Helper to check if date is same day (local time)
    const isSameDay = (d1: Date, d2: Date) =>
      d1.getDate() === d2.getDate() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getFullYear() === d2.getFullYear();

    if (filter === "today") {
      // 6 intervals of 4 hours
      buckets = [
        { label: "12 AM - 4 AM", orders: 0, earnings: 0, users: 0 },
        { label: "4 AM - 8 AM", orders: 0, earnings: 0, users: 0 },
        { label: "8 AM - 12 PM", orders: 0, earnings: 0, users: 0 },
        { label: "12 PM - 4 PM", orders: 0, earnings: 0, users: 0 },
        { label: "4 PM - 8 PM", orders: 0, earnings: 0, users: 0 },
        { label: "8 PM - 12 AM", orders: 0, earnings: 0, users: 0 },
      ];

      orders.forEach((order) => {
        const orderDate = new Date(order.created_at || "");
        if (isNaN(orderDate.getTime())) return;

        if (
          orderDate.getDate() === currentDay &&
          orderDate.getMonth() === currentMonth &&
          orderDate.getFullYear() === currentYear
        ) {
          const hour = orderDate.getHours();
          const bucketIdx = Math.floor(hour / 4);
          if (bucketIdx >= 0 && bucketIdx < 6) {
            buckets[bucketIdx].orders += 1;
            if (order.status === "delivered") {
              buckets[bucketIdx].earnings += order.amount ? Number(order.amount) : 0;
            }
          }
        }
      });

      users.forEach((user) => {
        const userDate = new Date(user.created_at || "");
        if (isNaN(userDate.getTime())) return;

        if (
          userDate.getDate() === currentDay &&
          userDate.getMonth() === currentMonth &&
          userDate.getFullYear() === currentYear
        ) {
          const hour = userDate.getHours();
          const bucketIdx = Math.floor(hour / 4);
          if (bucketIdx >= 0 && bucketIdx < 6) {
            buckets[bucketIdx].users += 1;
          }
        }
      });
    } else if (filter === "this_week") {
      // Last 7 days including today
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const last7Days: Date[] = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(now.getDate() - i);
        last7Days.push(d);
      }

      buckets = last7Days.map((d) => {
        const dateStr = d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
        return {
          label: days[d.getDay()],
          rawDateRange: dateStr,
          orders: 0,
          earnings: 0,
          users: 0,
        };
      });

      orders.forEach((order) => {
        const orderDate = new Date(order.created_at || "");
        if (isNaN(orderDate.getTime())) return;

        const idx = last7Days.findIndex((d) => isSameDay(d, orderDate));
        if (idx !== -1) {
          buckets[idx].orders += 1;
          if (order.status === "delivered") {
            buckets[idx].earnings += order.amount ? Number(order.amount) : 0;
          }
        }
      });

      users.forEach((user) => {
        const userDate = new Date(user.created_at || "");
        if (isNaN(userDate.getTime())) return;

        const idx = last7Days.findIndex((d) => isSameDay(d, userDate));
        if (idx !== -1) {
          buckets[idx].users += 1;
        }
      });
    } else if (filter === "this_month") {
      // Calendar month split into 4 weeks: 1-7, 8-14, 15-21, 22+
      buckets = [
        { label: "Week 1", rawDateRange: "1st - 7th", orders: 0, earnings: 0, users: 0 },
        { label: "Week 2", rawDateRange: "8th - 14th", orders: 0, earnings: 0, users: 0 },
        { label: "Week 3", rawDateRange: "15th - 21st", orders: 0, earnings: 0, users: 0 },
        { label: "Week 4", rawDateRange: "22nd - End", orders: 0, earnings: 0, users: 0 },
      ];

      orders.forEach((order) => {
        const orderDate = new Date(order.created_at || "");
        if (isNaN(orderDate.getTime())) return;

        if (orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear) {
          const day = orderDate.getDate();
          let weekIdx = 0;
          if (day <= 7) weekIdx = 0;
          else if (day <= 14) weekIdx = 1;
          else if (day <= 21) weekIdx = 2;
          else weekIdx = 3;

          buckets[weekIdx].orders += 1;
          if (order.status === "delivered") {
            buckets[weekIdx].earnings += order.amount ? Number(order.amount) : 0;
          }
        }
      });

      users.forEach((user) => {
        const userDate = new Date(user.created_at || "");
        if (isNaN(userDate.getTime())) return;

        if (userDate.getMonth() === currentMonth && userDate.getFullYear() === currentYear) {
          const day = userDate.getDate();
          let weekIdx = 0;
          if (day <= 7) weekIdx = 0;
          else if (day <= 14) weekIdx = 1;
          else if (day <= 21) weekIdx = 2;
          else weekIdx = 3;

          buckets[weekIdx].users += 1;
        }
      });
    } else if (filter === "last_6months") {
      // Last 6 calendar months
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const last6Months: Date[] = [];
      for (let i = 5; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        last6Months.push(d);
      }

      buckets = last6Months.map((d) => ({
        label: months[d.getMonth()] + " " + d.getFullYear().toString().slice(-2),
        orders: 0,
        earnings: 0,
        users: 0,
      }));

      orders.forEach((order) => {
        const orderDate = new Date(order.created_at || "");
        if (isNaN(orderDate.getTime())) return;

        const idx = last6Months.findIndex(
          (d) => d.getMonth() === orderDate.getMonth() && d.getFullYear() === orderDate.getFullYear()
        );

        if (idx !== -1) {
          buckets[idx].orders += 1;
          if (order.status === "delivered") {
            buckets[idx].earnings += order.amount ? Number(order.amount) : 0;
          }
        }
      });

      users.forEach((user) => {
        const userDate = new Date(user.created_at || "");
        if (isNaN(userDate.getTime())) return;

        const idx = last6Months.findIndex(
          (d) => d.getMonth() === userDate.getMonth() && d.getFullYear() === userDate.getFullYear()
        );

        if (idx !== -1) {
          buckets[idx].users += 1;
        }
      });
    } else if (filter === "all") {
      if (orders.length === 0 && users.length === 0) {
        buckets = [{ label: "No Data", orders: 0, earnings: 0, users: 0 }];
      } else {
        // Find min date across both orders and users
        let minDate = new Date();
        orders.forEach((order) => {
          const d = new Date(order.created_at || "");
          if (!isNaN(d.getTime()) && d < minDate) minDate = d;
        });
        users.forEach((user) => {
          const d = new Date(user.created_at || "");
          if (!isNaN(d.getTime()) && d < minDate) minDate = d;
        });

        const startYear = minDate.getFullYear();
        const startMonth = minDate.getMonth();
        const endYear = now.getFullYear();
        const endMonth = now.getMonth();

        const monthDifference = (endYear - startYear) * 12 + (endMonth - startMonth);
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        if (monthDifference < 1) {
          // Same calendar month, bucket by weeks
          buckets = [
            { label: "Week 1", rawDateRange: "1st - 7th", orders: 0, earnings: 0, users: 0 },
            { label: "Week 2", rawDateRange: "8th - 14th", orders: 0, earnings: 0, users: 0 },
            { label: "Week 3", rawDateRange: "15th - 21st", orders: 0, earnings: 0, users: 0 },
            { label: "Week 4", rawDateRange: "22nd - End", orders: 0, earnings: 0, users: 0 },
          ];

          orders.forEach((order) => {
            const orderDate = new Date(order.created_at || "");
            if (isNaN(orderDate.getTime())) return;
            const day = orderDate.getDate();
            let weekIdx = 0;
            if (day <= 7) weekIdx = 0;
            else if (day <= 14) weekIdx = 1;
            else if (day <= 21) weekIdx = 2;
            else weekIdx = 3;

            buckets[weekIdx].orders += 1;
            if (order.status === "delivered") {
              buckets[weekIdx].earnings += order.amount ? Number(order.amount) : 0;
            }
          });

          users.forEach((user) => {
            const userDate = new Date(user.created_at || "");
            if (isNaN(userDate.getTime())) return;
            const day = userDate.getDate();
            let weekIdx = 0;
            if (day <= 7) weekIdx = 0;
            else if (day <= 14) weekIdx = 1;
            else if (day <= 21) weekIdx = 2;
            else weekIdx = 3;

            buckets[weekIdx].users += 1;
          });
        } else {
          // Group by calendar month up to 12 months
          const limitMonths = Math.min(monthDifference + 1, 12);
          const monthBuckets: Date[] = [];
          for (let i = limitMonths - 1; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            monthBuckets.push(d);
          }

          buckets = monthBuckets.map((d) => ({
            label: months[d.getMonth()] + " " + d.getFullYear().toString().slice(-2),
            orders: 0,
            earnings: 0,
            users: 0,
          }));

          orders.forEach((order) => {
            const orderDate = new Date(order.created_at || "");
            if (isNaN(orderDate.getTime())) return;

            const idx = monthBuckets.findIndex(
              (d) => d.getMonth() === orderDate.getMonth() && d.getFullYear() === orderDate.getFullYear()
            );

            if (idx !== -1) {
              buckets[idx].orders += 1;
              if (order.status === "delivered") {
                buckets[idx].earnings += order.amount ? Number(order.amount) : 0;
              }
            }
          });

          users.forEach((user) => {
            const userDate = new Date(user.created_at || "");
            if (isNaN(userDate.getTime())) return;

            const idx = monthBuckets.findIndex(
              (d) => d.getMonth() === userDate.getMonth() && d.getFullYear() === userDate.getFullYear()
            );

            if (idx !== -1) {
              buckets[idx].users += 1;
            }
          });
        }
      }
    }

    return buckets;
  }, [orders, users, filter]);

  // Total summary for selected range
  const summary = useMemo(() => {
    return chartData.reduce(
      (acc, curr) => {
        acc.orders += curr.orders;
        acc.earnings += curr.earnings;
        acc.users += curr.users;
        return acc;
      },
      { orders: 0, earnings: 0, users: 0 }
    );
  }, [chartData]);

  // SVG Chart Dimensions
  const width = 800;
  const height = 300;
  const margin = { top: 30, right: 35, bottom: 45, left: 60 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  // Max Values for Scaling
  const maxOrders = useMemo(() => {
    const val = Math.max(...chartData.map((d) => d.orders), 0);
    return val === 0 ? 5 : Math.ceil(val / 5) * 5;
  }, [chartData]);

  const maxEarnings = useMemo(() => {
    const val = Math.max(...chartData.map((d) => d.earnings), 0);
    if (val === 0) return 1000;
    const digits = Math.floor(Math.log10(val));
    const divisor = Math.pow(10, Math.max(digits - 1, 1));
    return Math.ceil(val / divisor) * divisor;
  }, [chartData]);

  const maxUsers = useMemo(() => {
    const val = Math.max(...chartData.map((d) => d.users), 0);
    return val === 0 ? 5 : Math.ceil(val / 5) * 5;
  }, [chartData]);

  const maxVal = useMemo(() => {
    if (activeMetric === "orders") return maxOrders;
    if (activeMetric === "earnings") return maxEarnings;
    return maxUsers;
  }, [activeMetric, maxOrders, maxEarnings, maxUsers]);

  // Step calculations
  const N = chartData.length;
  const stepWidth = plotWidth / N;
  const barWidth = stepWidth * 0.45;

  // Generate chart coordinates points (for lines)
  const points = useMemo<Point[]>(() => {
    return chartData.map((d, idx) => {
      const x = margin.left + idx * stepWidth + stepWidth / 2;
      const val = activeMetric === "orders" ? d.orders : activeMetric === "earnings" ? d.earnings : d.users;
      const heightVal = (val / maxVal) * plotHeight;
      const y = margin.top + plotHeight - heightVal;
      return { x, y };
    });
  }, [chartData, activeMetric, maxVal, stepWidth, plotHeight]);

  // Smooth bezier curve generator
  const getBezierPath = (pts: Point[]) => {
    if (pts.length === 0) return "";
    if (pts.length === 1) return `M ${pts[0].x - 15},${pts[0].y} L ${pts[0].x + 15},${pts[0].y}`;
    let d = `M ${pts[0].x},${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const curr = pts[i];
      const next = pts[i + 1];
      const cp1x = curr.x + (next.x - curr.x) / 3;
      const cp1y = curr.y;
      const cp2x = curr.x + 2 * (next.x - curr.x) / 3;
      const cp2y = next.y;
      d += ` C ${cp1x},${cp1y} ${cp2x},${cp2y} ${next.x},${next.y}`;
    }
    return d;
  };

  const linePath = useMemo(() => getBezierPath(points), [points]);

  const areaPath = useMemo(() => {
    if (points.length === 0) return "";
    const bottomY = margin.top + plotHeight;
    if (points.length === 1) {
      return `M ${points[0].x - 15},${points[0].y} L ${points[0].x + 15},${points[0].y} L ${points[0].x + 15},${bottomY} L ${points[0].x - 15},${bottomY} Z`;
    }
    return `${linePath} L ${points[points.length - 1].x},${bottomY} L ${points[0].x},${bottomY} Z`;
  }, [points, linePath, plotHeight]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  // Metric visual assets configuration
  const metricConfig = {
    orders: {
      color: "#4f46e5",
      hoverColor: "#818cf8",
      label: "Orders",
      format: (val: number) => `${val} orders`,
    },
    earnings: {
      color: "#10b981",
      hoverColor: "#34d399",
      label: "Earnings",
      format: (val: number) => `₹${val.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`,
    },
    users: {
      color: "#a855f7",
      hoverColor: "#c084fc",
      label: "Users",
      format: (val: number) => `${val} users`,
    },
  };

  const currentMetric = metricConfig[activeMetric];

  // Path generator for top-rounded rect bars
  const getBarPath = (x: number, y: number, w: number, h: number, r: number) => {
    if (h <= 0) return "";
    const radius = Math.min(r, h);
    return `
      M ${x},${y + h}
      v ${-(h - radius)}
      a ${radius},${radius} 0 0 1 ${radius},-${radius}
      h ${w - 2 * radius}
      a ${radius},${radius} 0 0 1 ${radius},${radius}
      v ${h - radius}
      z
    `;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative select-none ${
        isDark
          ? "rounded-2xl border border-slate-800 bg-slate-900/50 p-6 shadow-xl backdrop-blur-sm"
          : "rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
      }`}
    >
      {/* CHART HEADER */}
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold">Activity Trends</h2>
          <p className="text-xs text-slate-400 mt-1">
            Range totals: <span className="font-semibold text-indigo-400">{summary.orders} orders</span> ·{" "}
            <span className="font-semibold text-emerald-400">
              ₹{summary.earnings.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </span> ·{" "}
            <span className="font-semibold text-purple-400">{summary.users} users registered</span>
          </p>
        </div>

        {/* CONTROLS */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Chart Type Toggle Selector */}
          <div
            className={`flex rounded-full p-0.5 text-[10px] font-bold ${
              isDark ? "bg-slate-800/80" : "bg-slate-100"
            }`}
          >
            <button
              type="button"
              onClick={() => setChartType("line")}
              className={`rounded-full px-3 py-1 transition-all duration-200 ${
                chartType === "line"
                  ? isDark
                    ? "bg-slate-700 text-white"
                    : "bg-white text-slate-900 shadow-sm"
                  : "text-slate-400 hover:text-slate-250"
              }`}
            >
              Line
            </button>
            <button
              type="button"
              onClick={() => setChartType("bar")}
              className={`rounded-full px-3 py-1 transition-all duration-200 ${
                chartType === "bar"
                  ? isDark
                    ? "bg-slate-700 text-white"
                    : "bg-white text-slate-900 shadow-sm"
                  : "text-slate-400 hover:text-slate-250"
              }`}
            >
              Bar
            </button>
          </div>

          {/* Time Filter Option Selector */}
          <div
            className={
              isDark
                ? "flex rounded-full bg-slate-800/80 p-0.5"
                : "flex rounded-full bg-slate-100 p-0.5"
            }
          >
            {(["today", "this_week", "this_month", "last_6months", "all"] as FilterOption[]).map((opt) => {
              const labels: Record<FilterOption, string> = {
                today: "Today",
                this_week: "This Week",
                this_month: "This Month",
                last_6months: "Last 6M",
                all: "All",
              };
              const active = filter === opt;
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setFilter(opt);
                    setHoveredIdx(null);
                  }}
                  className={`rounded-full px-3.5 py-1 text-[11px] font-semibold transition-all duration-200 ${
                    active
                      ? isDark
                        ? "bg-slate-700 text-white shadow-sm"
                        : "bg-white text-slate-900 shadow-sm"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {labels[opt]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* SVG CHART */}
      <div className="relative w-full overflow-x-auto">
        <div className="min-w-[650px]">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
            {/* GRADIENT DEFINITION */}
            <defs>
              <linearGradient id="chartAreaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={currentMetric.color} stopOpacity={0.25} />
                <stop offset="100%" stopColor={currentMetric.color} stopOpacity={0.0} />
              </linearGradient>
            </defs>

            {/* GRID LINES & Y-AXIS */}
            {Array.from({ length: 5 }).map((_, idx) => {
              const yRatio = idx / 4;
              const yVal = margin.top + plotHeight * (1 - yRatio);
              const tickVal = Math.round(maxVal * yRatio);

              return (
                <g key={idx} className="opacity-50">
                  {/* Gridline */}
                  <line
                    x1={margin.left}
                    y1={yVal}
                    x2={width - margin.right}
                    y2={yVal}
                    stroke={isDark ? "#334155" : "#e2e8f0"}
                    strokeDasharray="4 4"
                    strokeWidth={1}
                  />

                  {/* Left Label (Active Metric) */}
                  <text
                    x={margin.left - 12}
                    y={yVal + 4}
                    textAnchor="end"
                    className="text-[10px] font-bold transition-all duration-300"
                    fill={currentMetric.color}
                  >
                    {activeMetric === "earnings"
                      ? `₹${tickVal >= 1000 ? `${(tickVal / 1000).toFixed(0)}k` : tickVal}`
                      : tickVal}
                  </text>
                </g>
              );
            })}

            {/* AREA PATH (Only for Line mode) */}
            {chartType === "line" && points.length > 0 && (
              <path
                d={areaPath}
                fill="url(#chartAreaGradient)"
                className="transition-all duration-500 ease-in-out"
              />
            )}

            {/* LINE PATH (Only for Line mode) */}
            {chartType === "line" && points.length > 0 && (
              <path
                d={linePath}
                fill="none"
                stroke={currentMetric.color}
                strokeWidth={3}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-all duration-500 ease-in-out"
              />
            )}

            {/* BAR COLUMNS RENDERING (Only for Bar mode) */}
            {chartType === "bar" &&
              chartData.map((d, idx) => {
                const xCenter = margin.left + idx * stepWidth + stepWidth / 2;
                const isCurrentHovered = hoveredIdx === idx;

                const barVal = activeMetric === "orders" ? d.orders : activeMetric === "earnings" ? d.earnings : d.users;
                const barHeight = (barVal / maxVal) * plotHeight;
                const barY = margin.top + plotHeight - barHeight;
                const barX = xCenter - barWidth / 2;

                return (
                  <g key={idx} className="pointer-events-none">
                    {barHeight > 0 && (
                      <path
                        d={getBarPath(barX, barY, barWidth, barHeight, 4)}
                        fill={isCurrentHovered ? currentMetric.hoverColor : currentMetric.color}
                        opacity={hoveredIdx !== null && !isCurrentHovered ? 0.35 : 1}
                        className="transition-all duration-300 ease-out"
                      />
                    )}
                  </g>
                );
              })}

            {/* GLOWING HOVER POINT (Only for Line mode) */}
            {chartType === "line" && hoveredIdx !== null && points[hoveredIdx] && (
              <g>
                <circle
                  cx={points[hoveredIdx].x}
                  cy={points[hoveredIdx].y}
                  r={8}
                  fill={currentMetric.color}
                  opacity={0.3}
                  className="transition-all duration-100 ease-out"
                />
                <circle
                  cx={points[hoveredIdx].x}
                  cy={points[hoveredIdx].y}
                  r={4.5}
                  fill={isDark ? "#0f172a" : "#ffffff"}
                  stroke={currentMetric.color}
                  strokeWidth={3}
                  className="transition-all duration-100 ease-out"
                />
              </g>
            )}

            {/* HOVER INTERACTIVITY TRIGGERS */}
            {chartData.map((d, idx) => {
              const xCenter = margin.left + idx * stepWidth + stepWidth / 2;
              const xStart = xCenter - stepWidth / 2;

              return (
                <g
                  key={idx}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className="cursor-pointer"
                >
                  {/* Vertical Guide Line on Hover */}
                  {hoveredIdx === idx && points[idx] && (
                    <line
                      x1={xCenter}
                      y1={margin.top}
                      x2={xCenter}
                      y2={margin.top + plotHeight}
                      stroke={isDark ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.06)"}
                      strokeWidth={1.5}
                      strokeDasharray="2 2"
                      className="pointer-events-none"
                    />
                  )}

                  {/* Highlight Column Background */}
                  {hoveredIdx === idx && (
                    <rect
                      x={xStart}
                      y={margin.top - 5}
                      width={stepWidth}
                      height={plotHeight + 10}
                      fill={isDark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.015)"}
                      rx={8}
                      className="pointer-events-none"
                    />
                  )}

                  {/* X Axis Label */}
                  <text
                    x={xCenter}
                    y={height - margin.bottom + 20}
                    textAnchor="middle"
                    className={`text-[10px] font-bold transition-colors duration-200 pointer-events-none ${
                      hoveredIdx === idx
                        ? isDark
                          ? "fill-slate-100"
                          : "fill-slate-900"
                        : isDark
                          ? "fill-slate-400"
                          : "fill-slate-500"
                    }`}
                  >
                    {d.label}
                  </text>
                  {d.rawDateRange && (
                    <text
                      x={xCenter}
                      y={height - margin.bottom + 32}
                      textAnchor="middle"
                      className="text-[9px] font-medium fill-slate-500 pointer-events-none"
                    >
                      {d.rawDateRange}
                    </text>
                  )}

                  {/* Transparency Cover for mouseover hover capture */}
                  <rect
                    x={xStart}
                    y={margin.top}
                    width={stepWidth}
                    height={plotHeight + margin.bottom}
                    fill="transparent"
                  />
                </g>
              );
            })}

            {/* BASELINE AXIS */}
            <line
              x1={margin.left}
              y1={height - margin.bottom}
              x2={width - margin.right}
              y2={height - margin.bottom}
              stroke={isDark ? "#475569" : "#cbd5e1"}
              strokeWidth={1.5}
            />
          </svg>
        </div>
      </div>

      {/* DYNAMIC FLOATING TOOLTIP */}
      {hoveredIdx !== null && (
        <div
          className={`absolute pointer-events-none rounded-2xl p-3 shadow-2xl text-xs flex flex-col gap-1.5 transition-transform duration-100 ease-out z-50 ${
            isDark
              ? "bg-slate-950/95 border border-slate-800 text-slate-200"
              : "bg-white/95 border border-slate-200 text-slate-800"
          }`}
          style={{
            transform: `translate3d(${mousePos.x + 16}px, ${mousePos.y + 16}px, 0)`,
            top: 0,
            left: 0,
            width: "160px",
          }}
        >
          <div className="font-bold border-b border-slate-800/10 pb-1 flex justify-between">
            <span>{chartData[hoveredIdx].label}</span>
            {chartData[hoveredIdx].rawDateRange && (
              <span className="opacity-60 font-semibold text-[10px]">{chartData[hoveredIdx].rawDateRange}</span>
            )}
          </div>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 opacity-80">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: currentMetric.color }} />
              {currentMetric.label}
            </span>
            <span className="font-bold">
              {activeMetric === "earnings"
                ? currentMetric.format(chartData[hoveredIdx].earnings)
                : activeMetric === "orders"
                ? chartData[hoveredIdx].orders
                : chartData[hoveredIdx].users}
            </span>
          </div>
        </div>
      )}

      {/* INTERACTIVE LEGEND / KEY FOOTER */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-4 border-t border-slate-800/10 pt-4 text-xs font-semibold">
        {(["orders", "earnings", "users"] as const).map((metric) => {
          const cfg = metricConfig[metric];
          const active = activeMetric === metric;
          return (
            <button
              key={metric}
              type="button"
              onClick={() => setActiveMetric(metric)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${
                active
                  ? metric === "orders"
                    ? isDark ? "bg-indigo-50/10 border-indigo-500/30 text-indigo-400" : "bg-indigo-50 border-indigo-200 text-indigo-700"
                    : metric === "earnings"
                    ? isDark ? "bg-emerald-50/10 border-emerald-500/30 text-emerald-400" : "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : isDark ? "bg-purple-500/10 border-purple-500/30 text-purple-400" : "bg-purple-50 border-purple-200 text-purple-700"
                  : isDark
                    ? "border-slate-800 text-slate-500 hover:text-slate-400"
                    : "border-gray-200 text-gray-400 hover:text-gray-600"
              }`}
            >
              <span
                className="h-2 w-2 rounded-full transition-transform"
                style={{
                  backgroundColor: active ? cfg.color : "#64748b",
                  transform: active ? "scale(1.2)" : "scale(1)",
                }}
              />
              <span>Show {cfg.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
