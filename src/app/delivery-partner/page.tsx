"use client";
import React, { useEffect, useMemo, useState } from "react";
import OrderCard from "./components/OrderCard";
import OrderDetail from "./components/OrderDetail";
import { getOrderListbyPartnerId } from "./services";
import { getGoogleMapsLoader } from "../services/googleMapsLoader";
import { useProfileStore } from "../store/useProfileStore";
import { getMockDeliveryOrders, getMockPickupOrders } from "./mockOrders";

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
  cash_payment_type?: string;
  cover_options?: string | null;
  isSecured?: boolean;
}

type DateFilter = "all" | "past" | "today" | "tomorrow" | "dayAfterTomorrow";
type SortMode = "nearest" | "zone";

interface Coordinates {
  lat: number;
  lng: number;
}

interface TravelMetric {
  distanceKm: number;
  durationMinutes: number | null;
  distanceText: string | null;
  durationText: string | null;
}

interface LocationAwareOrder extends order {
  distanceKm: number | null;
  distanceText: string | null;
  durationMinutes: number | null;
  durationText: string | null;
  isRecommended: boolean;
}

interface ZoneSection {
  zoneId: string;
  orders: LocationAwareOrder[];
}

const MANAGED_ZONES_BY_USER: Record<string, string[]> = {
  "9000000001": ["1", "2", "3"],
  "9000000002": ["4", "5"],
  "9000000004": ["6", "7"],
};

const getManagedZoneIdsForUser = (
  phone?: string | null,
  mobile?: number | null,
) => {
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

const getStartOfDay = (date: Date) => {
  const normalizedDate = new Date(date);
  normalizedDate.setHours(0, 0, 0, 0);
  return normalizedDate;
};

const isSameDay = (leftDate: Date, rightDate: Date) =>
  getStartOfDay(leftDate).getTime() === getStartOfDay(rightDate).getTime();

const getOrderZoneId = (order: order, isPickup: boolean) => {
  const zoneValue = isPickup ? order.pickupZoneId : order.deliveryZoneId;
  return zoneValue ? String(zoneValue) : null;
};

const extractCoordinates = (value?: string): Coordinates | null => {
  if (!value) {
    return null;
  }

  const coordinatePatterns = [
    /query=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/,
    /@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/,
    /!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/,
    /q=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/,
  ];

  for (const pattern of coordinatePatterns) {
    const match = value.match(pattern);
    if (match) {
      return {
        lat: Number(match[1]),
        lng: Number(match[2]),
      };
    }
  }

  return null;
};

const getDistanceKm = (source: Coordinates, destination: Coordinates) => {
  const earthRadiusKm = 6371;
  const latDelta = ((destination.lat - source.lat) * Math.PI) / 180;
  const lngDelta = ((destination.lng - source.lng) * Math.PI) / 180;
  const sourceLat = (source.lat * Math.PI) / 180;
  const destinationLat = (destination.lat * Math.PI) / 180;

  const haversineValue =
    Math.sin(latDelta / 2) * Math.sin(latDelta / 2) +
    Math.sin(lngDelta / 2) *
      Math.sin(lngDelta / 2) *
      Math.cos(sourceLat) *
      Math.cos(destinationLat);

  const arc =
    2 * Math.atan2(Math.sqrt(haversineValue), Math.sqrt(1 - haversineValue));
  return earthRadiusKm * arc;
};

const compareOrdersByNearestThenCreated = (
  leftOrder: LocationAwareOrder,
  rightOrder: LocationAwareOrder,
) => {
  if (
    leftOrder.durationMinutes !== null &&
    rightOrder.durationMinutes !== null
  ) {
    return leftOrder.durationMinutes - rightOrder.durationMinutes;
  }

  if (leftOrder.durationMinutes !== null) {
    return -1;
  }

  if (rightOrder.durationMinutes !== null) {
    return 1;
  }

  if (leftOrder.distanceKm !== null && rightOrder.distanceKm !== null) {
    return leftOrder.distanceKm - rightOrder.distanceKm;
  }

  if (leftOrder.distanceKm !== null) {
    return -1;
  }

  if (rightOrder.distanceKm !== null) {
    return 1;
  }

  const leftCreatedAt = leftOrder.created_at
    ? new Date(leftOrder.created_at).getTime()
    : Number.MAX_SAFE_INTEGER;
  const rightCreatedAt = rightOrder.created_at
    ? new Date(rightOrder.created_at).getTime()
    : Number.MAX_SAFE_INTEGER;

  if (leftCreatedAt !== rightCreatedAt) {
    return leftCreatedAt - rightCreatedAt;
  }

  return leftOrder.id.localeCompare(rightOrder.id);
};

const DeliveryPartnerPage = () => {
  const GOOGLE_MAPS_API_KEY = process.env
    .NEXT_PUBLIC_GOOGLE_MAP_API_KEY as string;
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [pickupOrders, setPickupOrders] = useState<order[]>([]);
  const [deliveryOrders, setDeliveryOrders] = useState<order[]>([]);
  const [pickUpTab, setPickUpTab] = useState(true);
  const [dateFilter, setDateFilter] = useState<DateFilter>("today");
  const [sortMode, setSortMode] = useState<SortMode>("nearest");
  const [partnerLocation, setPartnerLocation] = useState<Coordinates | null>(
    null,
  );
  const [locationStatus, setLocationStatus] = useState<
    "loading" | "ready" | "unsupported" | "denied" | "error"
  >("loading");
  const [travelMetrics, setTravelMetrics] = useState<
    Record<string, TravelMetric>
  >({});
  const [travelMetricsStatus, setTravelMetricsStatus] = useState<
    "idle" | "loading" | "ready" | "error" | "unavailable"
  >("idle");
  const [showMockData, setShowMockData] = useState(false);
  const { id, phone, mobile } = useProfileStore();

  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    setShowMockData(queryParams.get("mock") === "true");
  }, []);

  const mockPickupOrders = useMemo(() => getMockPickupOrders(), []);
  const mockDeliveryOrders = useMemo(() => getMockDeliveryOrders(), []);
  const fetchOrders = async () => {
    if (id) {
      const data = await getOrderListbyPartnerId(id);

      setPickupOrders(
        (data.pickup || []).sort((a: order, b: order) => {
          if (a.pickupZoneId && b.pickupZoneId) {
            return String(a.pickupZoneId).localeCompare(String(b.pickupZoneId));
          }
          return 0;
        }),
      );
      setDeliveryOrders(
        (data.delivery || []).sort((a: order, b: order) => {
          if (a.deliveryZoneId && b.deliveryZoneId) {
            return String(a.deliveryZoneId).localeCompare(
              String(b.deliveryZoneId),
            );
          }
          return 0;
        }),
      );
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [id]);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationStatus("unsupported");
      return;
    }

    setLocationStatus("loading");

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const nextLocation = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };

        setPartnerLocation((currentLocation) => {
          if (
            currentLocation &&
            getDistanceKm(currentLocation, nextLocation) < 0.05
          ) {
            return currentLocation;
          }

          return nextLocation;
        });
        setLocationStatus("ready");
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          setLocationStatus("denied");
          return;
        }

        setLocationStatus("error");
      },
      {
        enableHighAccuracy: true,
        maximumAge: 30000,
        timeout: 10000,
      },
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  const sourcePickupOrders = showMockData ? mockPickupOrders : pickupOrders;
  const sourceDeliveryOrders = showMockData
    ? mockDeliveryOrders
    : deliveryOrders;
  const ordersToDisplay = pickUpTab ? sourcePickupOrders : sourceDeliveryOrders;
  const managedZoneIds = useMemo(
    () => getManagedZoneIdsForUser(phone, mobile),
    [mobile, phone],
  );
  const currentDayKey = new Date().toDateString();
  const { today, tomorrow, dayAfterTomorrow } = useMemo(() => {
    const normalizedToday = getStartOfDay(new Date());
    const normalizedTomorrow = new Date(normalizedToday);
    normalizedTomorrow.setDate(normalizedToday.getDate() + 1);
    const normalizedDayAfterTomorrow = new Date(normalizedToday);
    normalizedDayAfterTomorrow.setDate(normalizedToday.getDate() + 2);

    return {
      today: normalizedToday,
      tomorrow: normalizedTomorrow,
      dayAfterTomorrow: normalizedDayAfterTomorrow,
    };
  }, [currentDayKey]);

  const filteredOrders = useMemo(
    () =>
      ordersToDisplay.filter((order) => {
        if (dateFilter === "all") {
          return true;
        }

        if (!order.schedule_pickup_date) {
          return false;
        }

        const orderDate = getStartOfDay(new Date(order.schedule_pickup_date));

        if (dateFilter === "past") {
          return orderDate < today;
        }

        if (dateFilter === "today") {
          return isSameDay(orderDate, today);
        }

        if (dateFilter === "tomorrow") {
          return isSameDay(orderDate, tomorrow);
        }

        return isSameDay(orderDate, dayAfterTomorrow);
      }),
    [dateFilter, dayAfterTomorrow, ordersToDisplay, today, tomorrow],
  );

  const filterOptions: { value: DateFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "past", label: "Past" },
    { value: "today", label: "Today" },
    { value: "tomorrow", label: "Tomorrow" },
    {
      value: "dayAfterTomorrow",
      label: dayAfterTomorrow.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
      }),
    },
  ];

  useEffect(() => {
    if (locationStatus !== "ready" || !partnerLocation) {
      setTravelMetrics({});
      setTravelMetricsStatus("idle");
      return;
    }

    if (!GOOGLE_MAPS_API_KEY) {
      setTravelMetrics({});
      setTravelMetricsStatus("unavailable");
      return;
    }

    const routeTargets = filteredOrders
      .map((order) => ({
        id: order.id,
        coordinates: extractCoordinates(
          pickUpTab ? order.pickup_location : order.delivery_location,
        ),
      }))
      .filter(
        (target): target is { id: string; coordinates: Coordinates } =>
          target.coordinates !== null,
      );

    if (routeTargets.length === 0) {
      setTravelMetrics({});
      setTravelMetricsStatus("unavailable");
      return;
    }

    let cancelled = false;

    const loadTravelMetrics = async () => {
      setTravelMetricsStatus("loading");

      try {
        const loader = getGoogleMapsLoader(GOOGLE_MAPS_API_KEY);
        await loader.importLibrary("maps");

        if (cancelled) {
          return;
        }

        const distanceMatrixService = new google.maps.DistanceMatrixService();
        const nextMetrics: Record<string, TravelMetric> = {};
        const chunkSize = 25;

        for (let index = 0; index < routeTargets.length; index += chunkSize) {
          const chunk = routeTargets.slice(index, index + chunkSize);
          const response =
            await new Promise<google.maps.DistanceMatrixResponse>(
              (resolve, reject) => {
                distanceMatrixService.getDistanceMatrix(
                  {
                    origins: [
                      new google.maps.LatLng(
                        partnerLocation.lat,
                        partnerLocation.lng,
                      ),
                    ],
                    destinations: chunk.map(
                      (target) =>
                        new google.maps.LatLng(
                          target.coordinates.lat,
                          target.coordinates.lng,
                        ),
                    ),
                    travelMode: google.maps.TravelMode.DRIVING,
                    unitSystem: google.maps.UnitSystem.METRIC,
                    drivingOptions: {
                      departureTime: new Date(),
                      trafficModel: google.maps.TrafficModel.BEST_GUESS,
                    },
                  },
                  (result, status) => {
                    if (status === "OK" && result) {
                      resolve(result);
                      return;
                    }

                    reject(new Error(`Distance Matrix failed: ${status}`));
                  },
                );
              },
            );

          const elements = response.rows[0]?.elements || [];

          elements.forEach((element, elementIndex) => {
            if (element.status !== "OK") {
              return;
            }

            const target = chunk[elementIndex];
            nextMetrics[target.id] = {
              distanceKm: element.distance ? element.distance.value / 1000 : 0,
              durationMinutes: element.duration_in_traffic
                ? Math.round(element.duration_in_traffic.value / 60)
                : element.duration
                  ? Math.round(element.duration.value / 60)
                  : null,
              distanceText: element.distance?.text || null,
              durationText:
                element.duration_in_traffic?.text ||
                element.duration?.text ||
                null,
            };
          });
        }

        if (!cancelled) {
          setTravelMetrics(nextMetrics);
          setTravelMetricsStatus(
            Object.keys(nextMetrics).length > 0 ? "ready" : "error",
          );
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to load Google Maps travel metrics", error);
          setTravelMetrics({});
          setTravelMetricsStatus("error");
        }
      }
    };

    loadTravelMetrics();

    return () => {
      cancelled = true;
    };
  }, [
    GOOGLE_MAPS_API_KEY,
    filteredOrders,
    locationStatus,
    partnerLocation,
    pickUpTab,
  ]);

  const locationAwareOrders = useMemo<LocationAwareOrder[]>(() => {
    const augmentedOrders = filteredOrders.map((order) => {
      const targetCoordinates = extractCoordinates(
        pickUpTab ? order.pickup_location : order.delivery_location,
      );

      const distanceKm =
        partnerLocation && targetCoordinates
          ? getDistanceKm(partnerLocation, targetCoordinates)
          : null;
      const travelMetric = travelMetrics[order.id];

      return {
        ...order,
        distanceKm: travelMetric?.distanceKm ?? distanceKm,
        distanceText:
          travelMetric?.distanceText ??
          (distanceKm !== null
            ? `${distanceKm.toFixed(distanceKm < 10 ? 1 : 0)} km`
            : null),
        durationMinutes: travelMetric?.durationMinutes ?? null,
        durationText: travelMetric?.durationText ?? null,
        isRecommended: false,
      };
    });

    if (sortMode === "nearest" && partnerLocation) {
      augmentedOrders.sort(compareOrdersByNearestThenCreated);
    }

    return augmentedOrders.map((order, index) => ({
      ...order,
      isRecommended:
        sortMode === "nearest" &&
        locationStatus === "ready" &&
        order.distanceKm !== null &&
        index === 0,
    }));
  }, [
    filteredOrders,
    locationStatus,
    partnerLocation,
    pickUpTab,
    sortMode,
    travelMetrics,
  ]);

  const zoneSections = useMemo<ZoneSection[]>(() => {
    if (sortMode !== "zone") {
      return [];
    }

    const zoneIdsFromOrders = Array.from(
      new Set(
        ordersToDisplay
          .map((order) => getOrderZoneId(order, pickUpTab))
          .filter((zoneId): zoneId is string => zoneId !== null),
      ),
    );

    const zoneIds = Array.from(
      new Set([...managedZoneIds, ...zoneIdsFromOrders]),
    ).sort((leftZone, rightZone) =>
      leftZone.localeCompare(rightZone, undefined, {
        numeric: true,
        sensitivity: "base",
      }),
    );

    const ordersByZone = locationAwareOrders.reduce<
      Record<string, LocationAwareOrder[]>
    >((accumulator, order) => {
      const zoneId = getOrderZoneId(order, pickUpTab);
      if (!zoneId) {
        return accumulator;
      }

      if (!accumulator[zoneId]) {
        accumulator[zoneId] = [];
      }

      accumulator[zoneId].push(order);
      return accumulator;
    }, {});

    return zoneIds
      .map((zoneId) => ({
        zoneId,
        orders: ordersByZone[zoneId] || [],
      }))
      .map((section) => ({
        ...section,
        orders: [...section.orders].sort(compareOrdersByNearestThenCreated),
      }));
  }, [
    locationAwareOrders,
    managedZoneIds,
    ordersToDisplay,
    pickUpTab,
    sortMode,
  ]);

  let locationStatusText = "Detecting live location for nearest-first routing.";
  if (sortMode === "zone") {
    locationStatusText =
      "Zone-first mode is active. Orders inside each zone are ranked by ETA and distance.";
  } else if (locationStatus === "unsupported") {
    locationStatusText =
      "Live location is not supported in this browser, so manual ordering is used.";
  } else if (locationStatus === "denied") {
    locationStatusText =
      "Location access is blocked. Enable it to rank orders by distance and ETA.";
  } else if (locationStatus === "error") {
    locationStatusText =
      "Unable to fetch live location right now. Zone order is still available.";
  } else if (locationStatus === "ready") {
    if (travelMetricsStatus === "loading") {
      locationStatusText =
        "Calculating live road distance and ETA with Google Maps.";
    } else if (travelMetricsStatus === "ready") {
      locationStatusText = `Showing ${
        pickUpTab ? "pickup" : "delivery"
      } orders using ${
        sortMode === "nearest" ? "road ETA priority" : "zone-first"
      } order.`;
    } else if (travelMetricsStatus === "error") {
      locationStatusText =
        "Google Maps ETA is unavailable right now, so the list falls back to straight-line distance.";
    } else if (travelMetricsStatus === "unavailable") {
      locationStatusText =
        "Route ETA is unavailable for these orders, so distance fallback is being used.";
    } else {
      locationStatusText = `Showing ${
        pickUpTab ? "pickup" : "delivery"
      } orders with live routing support.`;
    }
  }

  const selectedOrder = useMemo(
    () =>
      locationAwareOrders.find((order) => order.id === selectedOrderId) ?? null,
    [locationAwareOrders, selectedOrderId],
  );
  const recommendedOrder = useMemo(
    () => locationAwareOrders.find((order) => order.isRecommended) ?? null,
    [locationAwareOrders],
  );

  const handleOpenBestRoute = () => {
    if (!recommendedOrder) {
      return;
    }

    const routeLink = pickUpTab
      ? recommendedOrder.pickup_location
      : recommendedOrder.delivery_location;

    if (routeLink) {
      window.open(routeLink, "_blank");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 font-sans">
      <div className="container mx-auto">
        <div className="mb-6 md:flex md:items-center md:justify-between">
          <h1 className="mb-4 text-2xl font-bold md:mb-0">Orders</h1>
          <div className="relative inline-flex w-full rounded-2xl border border-gray-200 bg-white p-1 shadow-sm md:w-auto">
            <span
              className={`pointer-events-none absolute top-1 bottom-1 w-[calc(50%-0.25rem)] rounded-xl bg-black shadow-sm transition-transform duration-300 ease-out ${
                pickUpTab ? "translate-x-0" : "translate-x-full"
              }`}
            />
            <button
              type="button"
              onClick={() => setPickUpTab(true)}
              className={`relative z-10 w-1/2 rounded-xl px-6 py-3 text-left transition-colors duration-300 md:w-44 ${
                pickUpTab ? "text-white" : "text-gray-700 hover:text-gray-900"
              }`}
            >
              <p
                className={`text-sm font-medium ${
                  pickUpTab ? "text-gray-200" : "text-gray-500"
                }`}
              >
                Pickup
              </p>
              <p className="text-2xl leading-tight font-bold">
                {sourcePickupOrders.length}
              </p>
            </button>

            <button
              type="button"
              onClick={() => setPickUpTab(false)}
              className={`relative z-10 w-1/2 rounded-xl px-6 py-3 text-left transition-colors duration-300 md:w-44 ${
                !pickUpTab ? "text-white" : "text-gray-700 hover:text-gray-900"
              }`}
            >
              <p
                className={`text-sm font-medium ${
                  !pickUpTab ? "text-gray-200" : "text-gray-500"
                }`}
              >
                Delivery
              </p>
              <p className="text-2xl leading-tight font-bold">
                {sourceDeliveryOrders.length}
              </p>
            </button>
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
                  className={`flex-1 rounded-xl px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-black text-white shadow-sm"
                      : "text-gray-700 hover:bg-white/70"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-gray-900">
                Routing Assistant
              </p>
              <p className="text-sm text-gray-500">{locationStatusText}</p>
            </div>
            <div className="inline-flex rounded-xl bg-gray-100 p-1">
              <button
                type="button"
                onClick={() => setSortMode("nearest")}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  sortMode === "nearest"
                    ? "bg-black text-white shadow-sm"
                    : "text-gray-700 hover:bg-white"
                }`}
              >
                Nearest First
              </button>
              <button
                type="button"
                onClick={() => setSortMode("zone")}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  sortMode === "zone"
                    ? "bg-black text-white shadow-sm"
                    : "text-gray-700 hover:bg-white"
                }`}
              >
                Zone First
              </button>
            </div>
            {/* <button
              type="button"
              onClick={handleOpenBestRoute}
              disabled={!recommendedOrder}
              className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50"
            >
              Open Best Route
            </button> */}
          </div>
          {/* {recommendedOrder && (
            <p className="mt-3 text-sm text-gray-500">
              Best next stop: <span className="font-semibold text-gray-800">{recommendedOrder.sender_name}</span>
              {recommendedOrder.durationText ? ` · ${recommendedOrder.durationText}` : ''}
              {recommendedOrder.distanceText ? ` · ${recommendedOrder.distanceText}` : ''}
            </p>
          )} */}
        </div>
        {sortMode === "zone" ? (
          <div className="space-y-6">
            {zoneSections.map((section) => (
              <div key={section.zoneId}>
                <h2 className="mb-3 text-lg font-semibold text-gray-900">{`Zone ${section.zoneId}`}</h2>
                {section.orders.length > 0 ? (
                  <div className="md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
                    {section.orders.map((order, index) => (
                      <OrderCard
                        key={order.id}
                        order={{
                          ...order,
                          orderId: order.id,
                          phone: pickUpTab
                            ? order.sender_phone
                            : order.receiver_phone,
                        }}
                        index={index + 1}
                        onClick={() => setSelectedOrderId(order.id)}
                        type={pickUpTab ? "pickup" : "delivery"}
                        id={id || ""}
                        refetch={fetchOrders}
                        distanceKm={order.distanceKm}
                        distanceText={order.distanceText}
                        durationText={order.durationText}
                        // isRecommended={order.isRecommended}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-6 text-center text-gray-500">
                    No order to show
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {locationAwareOrders.map((order, index) => (
              <OrderCard
                key={order.id}
                order={{
                  ...order,
                  orderId: order.id,
                  phone: pickUpTab ? order.sender_phone : order.receiver_phone,
                }}
                index={index + 1}
                onClick={() => setSelectedOrderId(order.id)}
                type={pickUpTab ? "pickup" : "delivery"}
                id={id || ""}
                refetch={fetchOrders}
                distanceKm={order.distanceKm}
                distanceText={order.distanceText}
                durationText={order.durationText}
                // isRecommended={order.isRecommended}
              />
            ))}
          </div>
        )}
        {((sortMode === "zone" && zoneSections.length === 0) ||
          (sortMode !== "zone" && filteredOrders.length === 0)) && (
          <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center text-gray-500">
            No orders found for the selected date.
          </div>
        )}
        {selectedOrder && (
          <OrderDetail
            order={selectedOrder}
            refetch={fetchOrders}
            onClose={() => setSelectedOrderId(null)}
            type={pickUpTab ? "pickup" : "delivery"}
          />
        )}
      </div>
    </div>
  );
};

export default DeliveryPartnerPage;
