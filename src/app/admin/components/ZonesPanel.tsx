"use client";

import React, { useMemo, useState } from "react";
import { UserProfile } from "../../services/userService";
import { OrderData } from "../../services/orderService";
import { zones as ZONE_PINCODES } from "../../constants";

interface ZonesPanelProps {
  partners: UserProfile[];
  orders: OrderData[];
  isDark: boolean;
}

// Hardcoded zone configuration mapping phone numbers to zone IDs
const MANAGED_ZONES_BY_USER: Record<string, string[]> = {
  "9000000001": ["1", "2", "3"],
  "9000000002": ["4", "5"],
  "9000000004": ["6", "7"],
};

const getManagedZoneIdsForUser = (phone?: string | null, mobile?: number | null) => {
  const possibleKeys = [
    phone,
    mobile !== null && mobile !== undefined ? String(mobile) : null,
  ]
    .filter((value): value is string => Boolean(value))
    .map((value) => value.trim());

  for (const key of possibleKeys) {
    if (MANAGED_ZONES_BY_USER[key]) {
      return MANAGED_ZONES_BY_USER[key];
    }
  }
  return [];
};

export const ZonesPanel: React.FC<ZonesPanelProps> = ({ partners, orders, isDark }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedZoneFilter, setSelectedZoneFilter] = useState<string>("all");
  const [expandedPartnerId, setExpandedPartnerId] = useState<string | null>(null);

  // Group partners and enrich them with their zones and orders
  const partnerData = useMemo(() => {
    return partners.map((partner) => {
      const managedZoneIds = getManagedZoneIdsForUser(partner.phone, partner.mobile);

      // Orders assigned to this partner (either as pickup or delivery partner)
      const assignedOrders = orders.filter(
        (order) =>
          order.deliveryPartnerID === partner.id ||
          order.pickupPartnerID === partner.id ||
          (order.deliveryPartner && order.deliveryPartner === partner.full_name) ||
          (order.pickupPartner && order.pickupPartner === partner.full_name)
      );

      const activeOrders = assignedOrders.filter(
        (order) => order.status !== "delivered" && order.status !== "cancelled"
      );

      const completedOrders = assignedOrders.filter((order) => order.status === "delivered");

      return {
        ...partner,
        zones: managedZoneIds,
        activeOrders,
        completedOrders,
        totalOrdersCount: assignedOrders.length,
      };
    });
  }, [partners, orders]);

  // Filter partners based on search and zone filters
  const filteredPartners = useMemo(() => {
    return partnerData.filter((partner) => {
      const matchesSearch =
        (partner.full_name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (partner.phone || "").includes(searchQuery) ||
        (partner.mobile ? String(partner.mobile) : "").includes(searchQuery);

      const matchesZone =
        selectedZoneFilter === "all" || partner.zones.includes(selectedZoneFilter);

      return matchesSearch && matchesZone;
    });
  }, [partnerData, searchQuery, selectedZoneFilter]);

  // Total Summary counts
  const summary = useMemo(() => {
    const activeDeliveriesCount = orders.filter(
      (o) => o.status !== "delivered" && o.status !== "cancelled"
    ).length;

    const unassignedOrdersCount = orders.filter(
      (o) => !o.deliveryPartnerID && !o.pickupPartnerID && o.status !== "cancelled" && o.status !== "delivered"
    ).length;

    return {
      totalPartners: partners.length,
      totalZones: Object.keys(ZONE_PINCODES).length,
      activeDeliveries: activeDeliveriesCount,
      unassignedOrders: unassignedOrdersCount,
    };
  }, [partners, orders]);

  const toggleExpandPartner = (partnerId: string) => {
    setExpandedPartnerId(expandedPartnerId === partnerId ? null : partnerId);
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "delivered":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "pickedUp":
        return "bg-indigo-500/10 text-indigo-400 border-indigo-500/20";
      case "yetToPickUp":
        return "bg-amber-500/10 text-amber-400 border-amber-500/20";
      default:
        return "bg-slate-500/10 text-slate-400 border-slate-500/20";
    }
  };

  return (
    <div className="space-y-6">
      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className={`p-4 rounded-2xl shadow-lg border ${
          isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-800"
        }`}>
          <p className="text-xs text-slate-400 uppercase font-semibold">Total Partners</p>
          <p className="text-2xl font-bold mt-1">{summary.totalPartners}</p>
        </div>

        <div className={`p-4 rounded-2xl shadow-lg border ${
          isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-800"
        }`}>
          <p className="text-xs text-slate-400 uppercase font-semibold">Total Zones</p>
          <p className="text-2xl font-bold mt-1">{summary.totalZones}</p>
        </div>

        <div className={`p-4 rounded-2xl shadow-lg border ${
          isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-800"
        }`}>
          <p className="text-xs text-slate-400 uppercase font-semibold">Active Orders</p>
          <p className="text-2xl font-bold mt-1 text-indigo-400">{summary.activeDeliveries}</p>
        </div>

        <div className={`p-4 rounded-2xl shadow-lg border ${
          isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-800"
        }`}>
          <p className="text-xs text-slate-400 uppercase font-semibold">Unassigned Orders</p>
          <p className="text-2xl font-bold mt-1 text-amber-500">{summary.unassignedOrders}</p>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className={`p-4 rounded-2xl shadow-lg border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
        isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-800"
      }`}>
        <div className="flex flex-1 flex-col md:flex-row gap-3">
          {/* SEARCH */}
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-700/60 flex-1">
            <span className="text-slate-400">🔍</span>
            <input
              type="text"
              placeholder="Search delivery partner name or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm w-full outline-none placeholder:text-slate-500"
            />
          </div>

          {/* ZONE FILTER */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">Zone Filter:</span>
            <select
              value={selectedZoneFilter}
              onChange={(e) => setSelectedZoneFilter(e.target.value)}
              className={`text-xs font-bold rounded-xl border border-slate-700/60 px-3 py-2 outline-none ${
                isDark ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-800"
              }`}
            >
              <option value="all">All Zones</option>
              {Array.from({ length: 7 }).map((_, i) => (
                <option key={i + 1} value={String(i + 1)}>
                  Zone {i + 1}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="text-xs text-slate-400 font-medium">
          Showing {filteredPartners.length} of {partners.length} partners
        </div>
      </div>

      {/* MAIN LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LIST OF PARTNERS (LEFT 2 COLS) */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-base font-bold flex items-center gap-2">
            <span>📦</span> Delivery Partner Workloads
          </h3>

          {filteredPartners.length === 0 ? (
            <div className={`p-8 rounded-2xl shadow-lg border text-center ${
              isDark ? "bg-slate-900 border-slate-800 text-slate-400" : "bg-white border-slate-200 text-slate-500"
            }`}>
              No delivery partners match the selected filters.
            </div>
          ) : (
            filteredPartners.map((partner) => {
              const isExpanded = expandedPartnerId === partner.id;

              return (
                <div
                  key={partner.id}
                  className={`rounded-2xl border shadow-lg overflow-hidden transition-all duration-200 ${
                    isExpanded
                      ? isDark
                        ? "border-slate-700 bg-slate-900/60"
                        : "border-slate-300 bg-slate-50/60"
                      : isDark
                        ? "border-slate-800 bg-slate-900/30 hover:border-slate-700"
                        : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  {/* HEADER (COLLAPSED CARD) */}
                  <div
                    onClick={() => toggleExpandPartner(partner.id)}
                    className="p-5 flex items-center justify-between cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      {/* Avatar placeholder */}
                      <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-sky-400 flex items-center justify-center font-bold text-white uppercase text-sm">
                        {(partner.full_name || "DP").substring(0, 2)}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm leading-snug">{partner.full_name || "Unnamed Partner"}</h4>
                        <p className="text-xs text-slate-400">{partner.phone || partner.mobile || "No phone"}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      {/* Zones badges */}
                      <div className="hidden sm:flex flex-wrap gap-1.5">
                        {partner.zones.length === 0 ? (
                          <span className="text-[10px] px-2 py-0.5 rounded-full border border-dashed border-slate-600 text-slate-500">
                            Unassigned
                          </span>
                        ) : (
                          partner.zones.map((zId) => (
                            <span
                              key={zId}
                              className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                            >
                              Zone {zId}
                            </span>
                          ))
                        )}
                      </div>

                      {/* Workload badges */}
                      <div className="text-right">
                        <p className="text-xs font-semibold">
                          <span className="text-indigo-400">{partner.activeOrders.length} active</span>
                        </p>
                        <p className="text-[10px] text-slate-400">{partner.completedOrders.length} completed</p>
                      </div>

                      <span className="text-slate-400 text-xs transition-transform duration-200">
                        {isExpanded ? "▲" : "▼"}
                      </span>
                    </div>
                  </div>

                  {/* DETAILS (EXPANDED PART) */}
                  {isExpanded && (
                    <div className={`p-5 border-t border-dashed ${isDark ? "border-slate-800" : "border-slate-200"}`}>
                      {/* Zones display for mobile */}
                      <div className="flex sm:hidden flex-wrap gap-1.5 mb-4 items-center">
                        <span className="text-xs text-slate-400 font-semibold mr-1">Zones:</span>
                        {partner.zones.map((zId) => (
                          <span
                            key={zId}
                            className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                          >
                            Zone {zId}
                          </span>
                        ))}
                      </div>

                      {/* TABS OF ORDERS */}
                      <div className="space-y-4">
                        {/* ACTIVE ORDERS */}
                        <div>
                          <h5 className="text-xs font-bold text-slate-400 uppercase mb-2">
                            Active Tasks ({partner.activeOrders.length})
                          </h5>
                          {partner.activeOrders.length === 0 ? (
                            <p className="text-xs text-slate-500 italic">No current active orders assigned.</p>
                          ) : (
                            <div className="space-y-2">
                              {partner.activeOrders.map((order) => (
                                <div
                                  key={order.id}
                                  className={`p-3 rounded-xl border text-xs flex justify-between gap-3 ${
                                    isDark ? "bg-slate-950 border-slate-800" : "bg-slate-50 border-slate-200"
                                  }`}
                                >
                                  <div className="space-y-1">
                                    <div className="flex items-center gap-2">
                                      <span className="font-bold text-slate-300">#{order.id}</span>
                                      <span className={`px-2 py-0.5 rounded-full border text-[9px] font-bold ${getStatusBadgeClass(order.status)}`}>
                                        {order.status}
                                      </span>
                                    </div>
                                    <p className="text-slate-400 line-clamp-1">
                                      Route: {order.sender_address} → {order.receiver_address}
                                    </p>
                                    <div className="flex gap-4 text-[10px] text-slate-500">
                                      <span>Pickup Zone: {order.pickupZoneId || "-"}</span>
                                      <span>Delivery Zone: {order.deliveryZoneId || "-"}</span>
                                    </div>
                                  </div>
                                  <div className="text-right flex flex-col justify-between items-end">
                                    <span className="font-bold text-slate-200">
                                      ₹{order.amount ? Number(order.amount).toFixed(2) : "0.00"}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* COMPLETED ORDERS */}
                        <div className="pt-2">
                          <h5 className="text-xs font-bold text-slate-400 uppercase mb-2">
                            Completed History ({partner.completedOrders.length})
                          </h5>
                          {partner.completedOrders.length === 0 ? (
                            <p className="text-xs text-slate-500 italic">No completed orders history.</p>
                          ) : (
                            <div className="max-h-48 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                              {partner.completedOrders.map((order) => (
                                <div
                                  key={order.id}
                                  className={`p-3 rounded-xl border text-xs flex justify-between gap-3 ${
                                    isDark ? "bg-slate-950/40 border-slate-800/60" : "bg-slate-50/40 border-slate-200/60"
                                  }`}
                                >
                                  <div>
                                    <p className="font-bold text-slate-400">#{order.id}</p>
                                    <p className="text-slate-500 mt-1 line-clamp-1">
                                      {order.sender_address} → {order.receiver_address}
                                    </p>
                                  </div>
                                  <div className="text-right">
                                    <span className="font-bold text-slate-400">
                                      ₹{order.amount ? Number(order.amount).toFixed(2) : "0.00"}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* ZONES INFORMATION SIDEBOARD (RIGHT 1 COL - SUGGESTED INTERACTIVE MAP / INFO CARD) */}
        <div className="space-y-4">
          <h3 className="text-base font-bold flex items-center gap-2">
            <span>🗺️</span> Zone Coverage Info
          </h3>

          <div className={`p-5 rounded-2xl shadow-lg border ${
            isDark ? "bg-slate-900 border-slate-800 text-white" : "bg-white border-slate-200 text-slate-800"
          }`}>
            <p className="text-xs font-bold text-slate-400 uppercase mb-4">Pincodes mapped to Zones</p>

            <div className="space-y-3">
              {Object.entries(ZONE_PINCODES).map(([zoneKey, codes]) => {
                const zoneNumber = zoneKey.replace("zone", "");
                // Find DPs assigned to this zone
                const responsibleDPs = partnerData.filter((p) => p.zones.includes(zoneNumber));

                return (
                  <div
                    key={zoneKey}
                    className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                      isDark ? "bg-slate-950/80 border-slate-800/80" : "bg-slate-50 border-slate-200"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm text-indigo-400 uppercase">{zoneKey}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-slate-500/10 text-slate-400">
                        {codes.length} Pincodes
                      </span>
                    </div>

                    {/* DPs covering this zone */}
                    <div className="text-[11px]">
                      <span className="text-slate-400 font-semibold mr-1.5">Responsible:</span>
                      {responsibleDPs.length === 0 ? (
                        <span className="text-red-400 font-medium italic">No partner assigned</span>
                      ) : (
                        <span className="font-semibold">
                          {responsibleDPs.map((dp) => dp.full_name).join(", ")}
                        </span>
                      )}
                    </div>

                    {/* Collapsible list of pincodes */}
                    <div className="pt-1.5 border-t border-slate-800/20">
                      <p className="text-[10px] text-slate-500 font-bold uppercase mb-1">Pincode list:</p>
                      <div className="flex flex-wrap gap-1">
                        {codes.slice(0, 8).map((code) => (
                          <span
                            key={code}
                            className={`px-1.5 py-0.5 rounded text-[9px] font-semibold ${
                              isDark ? "bg-slate-800 text-slate-400" : "bg-slate-200 text-slate-600"
                            }`}
                          >
                            {code}
                          </span>
                        ))}
                        {codes.length > 8 && (
                          <span className="text-[9px] text-slate-500 font-bold self-center ml-1">
                            +{codes.length - 8} more
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
