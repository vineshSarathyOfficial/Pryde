"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { getOrderTracking } from "../services/orderService";
import Pack from "../assests/packl.png";
import { useMobileCheck } from "../hooks/useMobileCheck";
import { Package, MapPin, Calendar, ArrowLeft, Phone, Mail } from "lucide-react";

export default function TrackOrderPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId") as string;
  const isMobile = useMobileCheck();

  const [trackingSteps, setTrackingSteps] = useState<any[]>([]);
  const [orderInfo, setOrderInfo] = useState<any>(null);

  const slideVariants = {
    hidden: { x: "100%", opacity: 0 },
    visible: { x: 0, opacity: 1 },
    exit: { x: "-100%", opacity: 0 },
  };

  useEffect(() => {
    if (orderId) {
      getOrderTracking(orderId).then((res) => {
        if (res.success) {
          setTrackingSteps(res.data.data.steps);
          setOrderInfo(res.data.data.orderInfo);
        }
      });
    }
  }, [orderId]);

  const currentStep = trackingSteps.findLast((step) => step.completed);

  // ─── MOBILE VIEW ──────────────────────────────────────
  if (isMobile) {
    return (
      <div className="min-h-screen bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key="tracking"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={slideVariants}
            transition={{ duration: 0.25 }}
            className="flex flex-col bg-white pb-28"
          >
            {/* CONTENT WRAPPER */}
            <div className="w-full lg:max-w-3xl lg:px-8 lg:pt-8">
              {/* TOP */}
              <div className="px-5 pt-5 lg:px-0">
                <h1 className="text-[30px] font-bold text-black">
                  Track Order - {orderId}
                </h1>

                {/* ACTIVE STATUS */}
                <div className="mt-5 flex items-center gap-4 rounded-3xl bg-[#F6F6F6] p-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white">
                    <Image src={Pack} alt="pack" width={28} height={28} />
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Current Status</p>

                    <h2 className="mt-1 text-[18px] font-bold text-black">
                      {currentStep?.stepLabel || "Confirmed"}
                    </h2>
                  </div>
                </div>
              </div>

              {/* TIMELINE */}
              <div className="px-5 pt-8 pb-5 lg:px-0">
                <div className="space-y-1">
                  {trackingSteps?.map((step, index) => (
                    <div key={step.id} className="relative flex gap-4">
                      {/* LEFT */}
                      <div className="flex w-8 flex-col items-center">
                        <div
                          className={`z-10 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${step.stepLabel === "Delivered"
                            ? "bg-green-600 text-white"
                            : step.completed
                              ? "bg-black text-white"
                              : "border border-gray-300 bg-white"
                            }`}
                        >
                          {step.completed ? "✓" : ""}
                        </div>

                        {index !== trackingSteps.length - 1 && (
                          <div
                            className={`min-h-[48px] w-[2px] flex-1 ${step.completed
                              ? step.stepLabel === "Delivered"
                                ? "bg-green-600"
                                : "bg-black"
                              : "bg-gray-200"
                              }`}
                          />
                        )}
                      </div>

                      {/* RIGHT */}
                      <div className="flex-1 pb-8">
                        <h3
                          className={`text-[16px] font-semibold ${step.completed ? "text-black" : "text-gray-400"
                            }`}
                        >
                          {step.stepLabel}
                        </h3>

                        <p
                          className={`mt-1 text-sm leading-6 ${step.completed ? "text-gray-500" : "text-gray-400"
                            }`}
                        >
                          {step.stepDescription}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* STICKY FOOTER */}
            <div className="fixed bottom-0 left-0 right-0 border-t border-gray-100 bg-white p-4 pb-6 z-40">
              <button
                onClick={() => router.push("/")}
                className="w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white active:scale-[0.98]"
              >
                Back to Home
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // ─── DESKTOP VIEW ─────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#F9FAFB] text-gray-900 selection:bg-black selection:text-white">
      {/* Top sticky navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <button
            onClick={() => router.push("/")}
            className="group flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-black"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Back to Home
          </button>

          <span className="text-sm font-semibold text-gray-400">
            Order Tracker
          </span>
        </div>
      </header>

      {/* Main layout */}
      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

          {/* Timeline Pane (Left Columns) */}
          <div className="lg:col-span-2 space-y-6">

            {/* Page Header */}
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between bg-white border border-gray-100 rounded-3xl p-6 shadow-sm">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Tracking Shipment</p>
                <h1 className="text-2xl font-extrabold text-black mt-1">Order #{orderId}</h1>
              </div>

              {currentStep && (
                <span className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-bold ${currentStep.stepLabel === "Delivered"
                  ? "bg-green-100 text-green-800"
                  : "bg-black text-white"
                  }`}>
                  {currentStep.stepLabel}
                </span>
              )}
            </div>

            {/* Stepper Card */}
            <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
              <h2 className="text-lg font-bold text-black mb-6">Delivery Timeline</h2>

              <div className="relative">
                {trackingSteps?.map((step, index) => {
                  const isCurrent = currentStep?.id === step.id;
                  const isDelivered = step.stepLabel === "Delivered";

                  return (
                    <div key={step.id} className="relative flex gap-6">

                      {/* Step Connect Line */}
                      <div className="flex w-10 flex-col items-center">
                        <div
                          className={`z-10 flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold border-2 transition-all duration-300 ${isDelivered && step.completed
                            ? "bg-green-600 border-green-600 text-white shadow-lg shadow-green-600/10"
                            : step.completed
                              ? "bg-black border-black text-white shadow-lg shadow-black/10"
                              : "border-gray-200 bg-white text-gray-400"
                            } ${isCurrent ? "scale-110" : ""}`}
                        >
                          {step.completed ? "✓" : ""}
                        </div>

                        {index !== trackingSteps.length - 1 && (
                          <div
                            className={`min-h-[56px] w-[2.5px] flex-1 transition-all duration-300 ${step.completed
                              ? isDelivered
                                ? "bg-green-600"
                                : "bg-black"
                              : "bg-gray-100"
                              }`}
                          />
                        )}
                      </div>

                      {/* Step labels */}
                      <div className="flex-1 pb-10">
                        <h3
                          className={`text-base font-bold transition-colors ${step.completed ? "text-black" : "text-gray-400"
                            } ${isCurrent ? "text-lg text-black font-extrabold" : ""}`}
                        >
                          {step.stepLabel}
                        </h3>

                        <p
                          className={`mt-1.5 text-sm leading-6 transition-colors ${step.completed ? "text-gray-500" : "text-gray-400"
                            }`}
                        >
                          {step.stepDescription}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Details Pane (Right Column) */}
          <div className="lg:col-span-1 space-y-6">

            {/* Package details */}
            {orderInfo && (
              <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-5">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div className="p-2 bg-gray-50 rounded-xl">
                    <Package className="h-6 w-6 text-black" />
                  </div>
                  <div>
                    <h3 className="font-bold text-black text-sm">Package Details</h3>
                    <p className="text-[11px] text-gray-400">Basic parcel properties</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-gray-500">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-gray-400">Package Type</span>
                    <p className="text-black text-sm font-bold mt-0.5">{orderInfo.package_type || "N/A"}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-gray-400">Created At</span>
                    <p className="text-black text-sm font-bold mt-0.5">{orderInfo.created_at || "N/A"}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Route Addresses */}
            {orderInfo && (
              <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm space-y-5">
                <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                  <div className="p-2 bg-gray-50 rounded-xl">
                    <MapPin className="h-6 w-6 text-black" />
                  </div>
                  <div>
                    <h3 className="font-bold text-black text-sm">Route Addresses</h3>
                    <p className="text-[11px] text-gray-400">Origin and Destination</p>
                  </div>
                </div>

                <div className="relative pl-6 space-y-6 border-l-2 border-dashed border-gray-100 ml-3">

                  {/* Sender Address */}
                  <div className="relative">
                    <span className="absolute -left-[31px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-green-500 ring-4 ring-green-50" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Pickup Address</span>
                    <p className="text-black text-xs font-bold mt-1 leading-5 text-justify">{orderInfo.sender_address || "N/A"}</p>
                  </div>

                  {/* Receiver Address */}
                  <div className="relative">
                    <span className="absolute -left-[31px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 ring-4 ring-red-50" />
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Delivery Address</span>
                    <p className="text-black text-xs font-bold mt-1 leading-5 text-justify">{orderInfo.receiver_address || "N/A"}</p>
                  </div>

                </div>
              </div>
            )}

            {/* Customer Support Card */}
            <div className="bg-black text-white rounded-3xl p-6 shadow-lg border border-neutral-800 space-y-5">
              <div>
                <h3 className="text-lg font-bold text-white">Need Assistance?</h3>
                <p className="text-xs text-neutral-400 mt-1">Have any questions about this parcel shipment? Reach out to support.</p>
              </div>

              <div className="grid grid-cols-1 gap-2 pt-2 text-xs font-semibold">
                <a href="tel:+919000090000" className="flex items-center gap-3 rounded-2xl bg-white/10 hover:bg-white/15 transition-all p-3 text-white">
                  <Phone size={16} />
                  <span>+91 90000 90000</span>
                </a>
                <a href="mailto:support@pryde.co.in" className="flex items-center gap-3 rounded-2xl bg-white/10 hover:bg-white/15 transition-all p-3 text-white">
                  <Mail size={16} />
                  <span>support@pryde.co.in</span>
                </a>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
