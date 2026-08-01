"use client";

import React, { useMemo, useState } from "react";
import { UserProfile } from "../../services/userService";
import { OrderData } from "../../services/orderService";
import DeliveryPartnerView from "../../delivery-partner/components/DeliveryPartnerView";

interface ZonesPanelProps {
  partners: UserProfile[];
  orders: OrderData[];
  isDark: boolean;
}

export const ZonesPanel: React.FC<ZonesPanelProps> = ({
  partners,
  orders,
  isDark,
}) => {
  const [selectedPartnerForView, setSelectedPartnerForView] = useState<
    any | null
  >(null);

  // Group partners and enrich them with their orders
  const partnerData = useMemo(() => {
    return partners.map((partner) => {
      // Orders assigned to this partner (either as pickup or delivery partner)
      const assignedOrders = orders.filter(
        (order) =>
          order.deliveryPartnerID === partner.id ||
          order.pickupPartnerID === partner.id ||
          (order.deliveryPartner &&
            order.deliveryPartner === partner.full_name) ||
          (order.pickupPartner && order.pickupPartner === partner.full_name),
      );

      const activeOrders = assignedOrders.filter(
        (order) => order.status !== "delivered" && order.status !== "cancelled",
      );

      const completedOrders = assignedOrders.filter(
        (order) => order.status === "delivered",
      );

      return {
        ...partner,
        activeOrders,
        completedOrders,
        totalOrdersCount: assignedOrders.length,
      };
    });
  }, [partners, orders]);

  const filteredPartners = partnerData;

  // Total Summary counts
  const summary = useMemo(() => {
    const activeDeliveriesCount = orders.filter(
      (o) => o.status !== "delivered" && o.status !== "cancelled",
    ).length;

    const unassignedOrdersCount = orders.filter(
      (o) =>
        !o.deliveryPartnerID &&
        !o.pickupPartnerID &&
        o.status !== "cancelled" &&
        o.status !== "delivered",
    ).length;

    return {
      totalPartners: partners.length,
      activeDeliveries: activeDeliveriesCount,
      unassignedOrders: unassignedOrdersCount,
    };
  }, [partners, orders]);

  if (selectedPartnerForView) {
    return (
      <div className="space-y-6">
        <div>
          <button
            type="button"
            onClick={() => setSelectedPartnerForView(null)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold shadow-sm transition active:scale-[0.98] ${
              isDark
                ? "bg-slate-800 text-white hover:bg-slate-700"
                : "bg-slate-200 text-slate-800 hover:bg-slate-300"
            }`}
          >
            &larr; Back to Partner Workloads
          </button>
        </div>

        <div
          className={`rounded-3xl border p-6 shadow-lg ${
            isDark
              ? "border-slate-800 bg-slate-900/50 text-white"
              : "border-slate-200 bg-white text-slate-800"
          }`}
        >
          <div className="mb-6 flex items-center justify-between border-b border-slate-800/20 pb-4 dark:border-slate-200/10">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-sky-400 text-sm font-bold text-white uppercase">
                {(selectedPartnerForView.full_name || "DP").substring(0, 2)}
              </div>
              <div>
                <h4 className="text-base font-bold">
                  {selectedPartnerForView.full_name || "Unnamed Partner"}
                </h4>
                <p className="mt-0.5 text-xs text-slate-400">
                  {selectedPartnerForView.phone ||
                    selectedPartnerForView.mobile ||
                    "No phone"}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-bold text-indigo-400">
              Active View Mode
            </span>
          </div>

          <DeliveryPartnerView
            overridePartnerId={selectedPartnerForView.id}
            overridePhone={selectedPartnerForView.phone}
            overrideMobile={selectedPartnerForView.mobile}
            isEmbed={true}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div
          className={`rounded-2xl border p-4 shadow-lg ${
            isDark
              ? "border-slate-800 bg-slate-900 text-white"
              : "border-slate-200 bg-white text-slate-800"
          }`}
        >
          <p className="text-xs font-semibold text-slate-400 uppercase">
            Total Partners
          </p>
          <p className="mt-1 text-2xl font-bold">{summary.totalPartners}</p>
        </div>

        <div
          className={`rounded-2xl border p-4 shadow-lg ${
            isDark
              ? "border-slate-800 bg-slate-900 text-white"
              : "border-slate-200 bg-white text-slate-800"
          }`}
        >
          <p className="text-xs font-semibold text-slate-400 uppercase">
            Active Orders
          </p>
          <p className="mt-1 text-2xl font-bold text-indigo-400">
            {summary.activeDeliveries}
          </p>
        </div>

        <div
          className={`rounded-2xl border p-4 shadow-lg ${
            isDark
              ? "border-slate-800 bg-slate-900 text-white"
              : "border-slate-200 bg-white text-slate-800"
          }`}
        >
          <p className="text-xs font-semibold text-slate-400 uppercase">
            Unassigned Orders
          </p>
          <p className="mt-1 text-2xl font-bold text-amber-500">
            {summary.unassignedOrders}
          </p>
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="space-y-4">
        <h3 className="flex items-center gap-2 text-base font-bold">
          <span>📦</span> Delivery Partner Workloads
        </h3>

        {filteredPartners.length === 0 ? (
          <div
            className={`rounded-2xl border p-8 text-center shadow-lg ${
              isDark
                ? "border-slate-800 bg-slate-900 text-slate-400"
                : "border-slate-200 bg-white text-slate-500"
            }`}
          >
            No delivery partners match the selected filters.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPartners.map((partner) => (
              <div
                key={partner.id}
                onClick={() => setSelectedPartnerForView(partner)}
                className={`group cursor-pointer rounded-3xl border p-5 shadow-md transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                  isDark
                    ? "border-slate-800 bg-slate-900/40 text-white hover:border-slate-700 hover:bg-slate-900/60"
                    : "border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-sky-400 text-sm font-bold text-white uppercase">
                    {(partner.full_name || "DP").substring(0, 2)}
                  </div>
                  <div>
                    <h4 className="text-sm leading-snug font-bold transition-colors group-hover:text-indigo-400">
                      {partner.full_name || "Unnamed Partner"}
                    </h4>
                    <p className="text-slate-450 mt-0.5 text-xs">
                      {partner.phone || partner.mobile || "No phone"}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-slate-800/10 pt-4 text-xs dark:border-slate-200/5">
                  <div>
                    <span className="block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                      Active Tasks
                    </span>
                    <span className="text-sm font-bold text-indigo-400">
                      {partner.activeOrders.length} active
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                      History
                    </span>
                    <span className="text-sm font-bold text-slate-400">
                      {partner.completedOrders.length} completed
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex justify-end border-t border-slate-800/10 pt-3 dark:border-slate-200/5">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-400 group-hover:underline">
                    View Partner Console &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
