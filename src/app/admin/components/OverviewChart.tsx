"use client";

import React, { useMemo, useState, useRef } from "react";

interface OrderData {
  id: string;
  status: string;
  amount?: number;
  created_at?: Date | string;
}

interface OverviewChartProps {
  orders: OrderData[];
  isDark: boolean;
}

type FilterOption = "today" | "this_week" | "this_month" | "last_6months" | "all";

export const OverviewChart: React.FC<OverviewChartProps> = ({ orders, isDark }) => {
  const [filter, setFilter] = useState<FilterOption>("this_week");
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [showOrders, setShowOrders] = useState(true);
  const [showEarnings, setShowEarnings] = useState(true);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  // Grouping logic based on filter
  const chartData = useMemo(() => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentDay = now.getDate();

    let buckets: { label: string; orders: number; earnings: number; rawDateRange?: string }[] = [];

    // Helper to check if order date is same day
    const isSameDay = (d1: Date, d2: Date) =>
      d1.getDate() === d2.getDate() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getFullYear() === d2.getFullYear();

    if (filter === "today") {
      // 6 intervals of 4 hours
      buckets = [
        { label: "12 AM - 4 AM", orders: 0, earnings: 0 },
        { label: "4 AM - 8 AM", orders: 0, earnings: 0 },
        { label: "8 AM - 12 PM", orders: 0, earnings: 0 },
        { label: "12 PM - 4 PM", orders: 0, earnings: 0 },
        { label: "4 PM - 8 PM", orders: 0, earnings: 0 },
        { label: "8 PM - 12 AM", orders: 0, earnings: 0 },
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
    } else if (filter === "this_month") {
      // Calendar month split into 4 weeks: 1-7, 8-14, 15-21, 22+
      buckets = [
        { label: "Week 1", rawDateRange: "1st - 7th", orders: 0, earnings: 0 },
        { label: "Week 2", rawDateRange: "8th - 14th", orders: 0, earnings: 0 },
        { label: "Week 3", rawDateRange: "15th - 21st", orders: 0, earnings: 0 },
        { label: "Week 4", rawDateRange: "22nd - End", orders: 0, earnings: 0 },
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
    } else if (filter === "all") {
      if (orders.length === 0) {
        buckets = [{ label: "No Data", orders: 0, earnings: 0 }];
      } else {
        // Find range of orders to present readable month intervals
        let minDate = new Date();
        orders.forEach((order) => {
          const d = new Date(order.created_at || "");
          if (!isNaN(d.getTime()) && d < minDate) {
            minDate = d;
          }
        });

        const startYear = minDate.getFullYear();
        const startMonth = minDate.getMonth();
        const endYear = now.getFullYear();
        const endMonth = now.getMonth();

        const monthDifference = (endYear - startYear) * 12 + (endMonth - startMonth);
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

        if (monthDifference < 1) {
          // If all orders belong to the same calendar month, bucket by weeks of that month
          buckets = [
            { label: "Week 1", rawDateRange: "1st - 7th", orders: 0, earnings: 0 },
            { label: "Week 2", rawDateRange: "8th - 14th", orders: 0, earnings: 0 },
            { label: "Week 3", rawDateRange: "15th - 21st", orders: 0, earnings: 0 },
            { label: "Week 4", rawDateRange: "22nd - End", orders: 0, earnings: 0 },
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
        } else {
          // Group by calendar month up to last 12 months for readability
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
        }
      }
    }

    return buckets;
  }, [orders, filter]);

  // Total summary for selected range
  const summary = useMemo(() => {
    return chartData.reduce(
      (acc, curr) => {
        acc.orders += curr.orders;
        acc.earnings += curr.earnings;
        return acc;
      },
      { orders: 0, earnings: 0 }
    );
  }, [chartData]);

  // SVG Chart Dimensions
  const width = 800;
  const height = 300;
  const margin = { top: 30, right: 65, bottom: 45, left: 60 };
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

  // Step calculations
  const N = chartData.length;
  const stepWidth = plotWidth / N;

  // Compute bar widths dynamically depending on which columns are toggled
  const activeMetricsCount = (showOrders ? 1 : 0) + (showEarnings ? 1 : 0);
  const groupWidth = stepWidth * 0.55;
  const barWidth = activeMetricsCount > 0 ? (groupWidth / activeMetricsCount) - 2 : 0;

  // Path generator for top-rounded rect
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

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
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
          <h2 className="text-lg font-bold">Activity & Revenue</h2>
          <p className="text-xs text-slate-400">
            Selected range: <span className="font-semibold text-slate-300">{summary.orders} orders</span> ·{" "}
            <span className="font-semibold text-slate-300">
              ₹{summary.earnings.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
            </span>
          </p>
        </div>

        {/* CONTROLS */}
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
                className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all duration-200 ${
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

      {/* SVG CHART */}
      <div className="relative w-full overflow-x-auto">
        <div className="min-w-[650px]">
          <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
            {/* GRID LINES & Y-AXES */}
            {Array.from({ length: 5 }).map((_, idx) => {
              const yRatio = idx / 4;
              const yVal = margin.top + plotHeight * (1 - yRatio);
              const orderTickVal = Math.round(maxOrders * yRatio);
              const earningsTickVal = Math.round(maxEarnings * yRatio);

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

                  {/* Left Label (Orders) */}
                  {showOrders && (
                    <text
                      x={margin.left - 12}
                      y={yVal + 4}
                      textAnchor="end"
                      className="text-[10px] font-semibold transition-all duration-300"
                      fill={isDark ? "#818cf8" : "#4f46e5"}
                    >
                      {orderTickVal}
                    </text>
                  )}

                  {/* Right Label (Earnings) */}
                  {showEarnings && (
                    <text
                      x={width - margin.right + 12}
                      y={yVal + 4}
                      textAnchor="start"
                      className="text-[10px] font-semibold transition-all duration-300"
                      fill={isDark ? "#34d399" : "#10b981"}
                    >
                      ₹{earningsTickVal >= 1000 ? `${(earningsTickVal / 1000).toFixed(0)}k` : earningsTickVal}
                    </text>
                  )}
                </g>
              );
            })}

            {/* HOVER HIGHLIGHT / INTERACTIVITY TRIGGER COVERS */}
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
                  {/* Highlight Background */}
                  {hoveredIdx === idx && (
                    <rect
                      x={xStart}
                      y={margin.top - 5}
                      width={stepWidth}
                      height={plotHeight + 10}
                      fill={isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.02)"}
                      rx={8}
                    />
                  )}

                  {/* Transparency Cover for smooth mouseover hover */}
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

            {/* BARS */}
            {chartData.map((d, idx) => {
              const xCenter = margin.left + idx * stepWidth + stepWidth / 2;
              const isCurrentHovered = hoveredIdx === idx;

              // Compute X offsets based on metric toggles
              let ordersX = 0;
              let earningsX = 0;

              if (showOrders && showEarnings) {
                ordersX = xCenter - groupWidth / 2;
                earningsX = xCenter;
              } else if (showOrders) {
                ordersX = xCenter - barWidth / 2;
              } else if (showEarnings) {
                earningsX = xCenter - barWidth / 2;
              }

              // Heights
              const ordersHeight = showOrders ? (d.orders / maxOrders) * plotHeight : 0;
              const ordersY = margin.top + plotHeight - ordersHeight;

              const earningsHeight = showEarnings ? (d.earnings / maxEarnings) * plotHeight : 0;
              const earningsY = margin.top + plotHeight - earningsHeight;

              return (
                <g key={idx} className="pointer-events-none">
                  {/* Orders Bar */}
                  {showOrders && ordersHeight > 0 && (
                    <path
                      d={getBarPath(ordersX, ordersY, barWidth, ordersHeight, 4)}
                      fill={isCurrentHovered ? "#818cf8" : "#4f46e5"}
                      opacity={hoveredIdx !== null && !isCurrentHovered ? 0.35 : 1}
                      className="transition-all duration-300 ease-out"
                    />
                  )}

                  {/* Earnings Bar */}
                  {showEarnings && earningsHeight > 0 && (
                    <path
                      d={getBarPath(earningsX, earningsY, barWidth, earningsHeight, 4)}
                      fill={isCurrentHovered ? "#34d399" : "#10b981"}
                      opacity={hoveredIdx !== null && !isCurrentHovered ? 0.35 : 1}
                      className="transition-all duration-300 ease-out"
                    />
                  )}

                  {/* X Axis Labels */}
                  <text
                    x={xCenter}
                    y={height - margin.bottom + 20}
                    textAnchor="middle"
                    className={`text-[10px] font-bold transition-colors duration-200 ${
                      isCurrentHovered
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
                      className="text-[9px] font-medium fill-slate-500"
                    >
                      {d.rawDateRange}
                    </text>
                  )}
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
          className={`absolute pointer-events-none rounded-2xl p-3 shadow-2xl text-xs flex flex-col gap-2 transition-transform duration-100 ease-out z-50 ${
            isDark
              ? "bg-slate-950/95 border border-slate-800 text-slate-200"
              : "bg-white/95 border border-slate-200 text-slate-800"
          }`}
          style={{
            transform: `translate3d(${mousePos.x + 16}px, ${mousePos.y + 16}px, 0)`,
            top: 0,
            left: 0,
            width: "170px",
          }}
        >
          <div className="font-bold border-b border-slate-800/20 pb-1.5 flex justify-between">
            <span>{chartData[hoveredIdx].label}</span>
            {chartData[hoveredIdx].rawDateRange && (
              <span className="opacity-60 font-semibold">{chartData[hoveredIdx].rawDateRange}</span>
            )}
          </div>
          {showOrders && (
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 opacity-80">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                Orders
              </span>
              <span className="font-bold">{chartData[hoveredIdx].orders}</span>
            </div>
          )}
          {showEarnings && (
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 opacity-80">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                Earnings
              </span>
              <span className="font-bold">
                ₹{chartData[hoveredIdx].earnings.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
            </div>
          )}
        </div>
      )}

      {/* INTERACTIVE LEGEND / KEY FOOTER */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-8 border-t border-slate-800/10 pt-4 text-xs font-semibold">
        <button
          type="button"
          onClick={() => setShowOrders(!showOrders)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${
            showOrders
              ? isDark
                ? "bg-indigo-500/10 border-indigo-500/30 text-indigo-400"
                : "bg-indigo-50 border-indigo-200 text-indigo-700"
              : isDark
                ? "border-slate-800 text-slate-500 hover:text-slate-400"
                : "border-gray-200 text-gray-400 hover:text-gray-600"
          }`}
        >
          <span className={`h-2.5 w-2.5 rounded-full transition-transform ${showOrders ? "bg-indigo-500 scale-100" : "bg-slate-500 scale-90"}`} />
          <span>Orders {showOrders ? "Visible" : "Hidden"}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowEarnings(!showEarnings)}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${
            showEarnings
              ? isDark
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                : "bg-emerald-50 border-emerald-200 text-emerald-700"
              : isDark
                ? "border-slate-800 text-slate-500 hover:text-slate-400"
                : "border-gray-200 text-gray-400 hover:text-gray-600"
          }`}
        >
          <span className={`h-2.5 w-2.5 rounded-full transition-transform ${showEarnings ? "bg-emerald-500 scale-100" : "bg-slate-500 scale-90"}`} />
          <span>Earnings {showEarnings ? "Visible" : "Hidden"}</span>
        </button>
      </div>
    </div>
  );
};
