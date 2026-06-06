"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Package, MapPin, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Scoot from "../assests/scoot.png";
import Pack from "../assests/packl.png";
import ScootSelected from "../assests/scoot-selected.png";
import PackSelected from "../assests/pack-selected.png";
import { GoogleMapAutoSuggestion } from "./GoogleMapAutoSuggestion";
import { MapLocationDetails } from "../store/useMapLocationStore";
import { useProfileStore } from "../store/useProfileStore";
import { showNotification } from "./NotificationAlert";
import RestrictedItem from "../order-details/components/RestrictedItem";

interface MobileHomePageProps {
  pickUpDetails: MapLocationDetails;
  dropDetails: MapLocationDetails;
  setPickUpDetails: (details: Partial<MapLocationDetails>) => void;
  setDropDetails: (details: Partial<MapLocationDetails>) => void;
  setIsPickupMapOpen: (isOpen: boolean) => void;
  setIsDropMapOpen: (isOpen: boolean) => void;
  apiKey: string;
  showLocationSheet: boolean;
  setShowLocationSheet: (isOpen: boolean) => void;
  useNewUI?: boolean;
}

export const MobileHomePage: React.FC<MobileHomePageProps> = ({
  pickUpDetails,
  dropDetails,
  setPickUpDetails,
  setDropDetails,
  setIsPickupMapOpen,
  setIsDropMapOpen,
  apiKey,
  showLocationSheet,
  setShowLocationSheet,
  useNewUI = false,
}) => {
  const [activeTab, setActiveTab] = useState("send");
  const router = useRouter();
  const [orderId, setOrderId] = useState("");
  const { authenticated } = useProfileStore();
  const [clickedInfo, setClickedInfo] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isHeroCollapsed, setIsHeroCollapsed] = useState(false);

  const handleNextClick = () => {
    if (!pickUpDetails.value || !dropDetails.value) {
      showNotification({
        message: "Please select pickup and drop locations",
        type: "error",
      });
      return;
    }
    if (!authenticated) {
      router.push("/user-login?home=true");
      return;
    }
    router.push("/delivery-details");
  };

  const handlePickupCardClick = () => {
    if (useNewUI) {
      // Collapse hero with smooth animation
      setIsHeroCollapsed(true);
    } else {
      setShowLocationSheet(true);
    }
  };

  const handleDropCardClick = () => {
    if (useNewUI) {
      // Collapse hero with smooth animation
      setIsHeroCollapsed(true);
    } else {
      setShowLocationSheet(true);
    }
  };

  return (
    <>
      <div className="flex h-[calc(100dvh-80px)] flex-col bg-white">
        {/* SCROLLABLE CONTENT */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          {/* HERO EXPAND INDICATOR (shown when collapsed) */}
          {useNewUI && isHeroCollapsed && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsHeroCollapsed(false);
              }}
              className="sticky top-0 z-10 flex w-full items-center justify-center bg-[#F4FBF6] py-3 shadow-sm transition-all active:bg-[#E8F5EC]"
            >
              <div className="flex items-center gap-2 text-[#16A34A]">
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
                <span className="text-xs font-semibold">Show Details</span>
              </div>
            </button>
          )}

          <div className="px-4 pt-4">
          {/* HERO SECTION */}
        {useNewUI ? (
          /* NEW HERO - Green accent, Save 40% card */
          <div 
            className={`-mx-4 -mt-4 mb-4 overflow-hidden bg-[#F4FBF6] px-4 py-4 transition-all duration-700 ease-out ${
              isHeroCollapsed ? 'max-h-0 opacity-0 -translate-y-8' : 'max-h-[500px] opacity-100 translate-y-0'
            }`}
          >
            <div className="mb-4 inline-flex rounded-full border border-[#16A34A] px-4 py-2 text-[10px] font-semibold text-[#16A34A]">
              CHENNAI&apos;s MOST AFFORDABLE
            </div>

            <h1 className="text-[38px] font-bold leading-[1.05] tracking-[-1px] text-black">
              Door to Door
              <br />
              <span className="text-[#16A34A]">courier Delivery.</span>
            </h1>

            <p className="mt-4 max-w-[330px] text-[15px] leading-6 text-[#6B7280]">
              Doorstep Pickup, Same-Day Delivery, Safe Secured & On Time
              Delivery.
            </p>

            {/* SAVE 40% CARD */}
            {/* <div className="mt-5 rounded-2xl border border-[#16A34A] p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DCFCE7]">
                  💸
                </div>

                <div>
                  <p className="text-[18px] font-bold text-[#15803D]">
                    Save up to 40%
                  </p>

                  <p className="text-sm text-[#4B5563]">
                    Compared to other traditional couriers
                  </p>
                </div>
              </div>
            </div> */}
          </div>
        ) : (
          /* OLD HERO - Simple version */
          <div className="mb-4 p-2">
            <div className="mb-4 inline-flex rounded-full bg-[#F5F5F5] px-4 py-2 text-sm font-semibold text-black">
              SAME-DAY INTRA-CITY
            </div>

            <h1 className="text-[35px] font-bold leading-tight text-black">
              Door to Door
              <br />
              Courier Delivery
            </h1>
          </div>
        )}

        {/* SEND / TRACK TABS */}
        <div className="rounded-2xl bg-white p-2 shadow-sm">
          <div className="flex gap-2">
            {/* SEND */}
            <button
              className={`flex flex-1 items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold transition-all ${
                activeTab === "send" ? `bg-black text-white` : `text-gray-500`
              } `}
              onClick={() => setActiveTab("send")}
            >
              <Image
                src={activeTab === "send" ? ScootSelected : Scoot}
                alt="Send Parcel"
                width={20}
                height={20}
              />

              <span className="text-[16px] font-semibold">Send Parcel</span>
            </button>

            {/* TRACK */}
            <button
              className={`flex flex-1 items-center justify-center gap-2 rounded-2xl py-3 text-sm font-semibold transition-all ${
                activeTab === "track" ? `bg-black text-white` : `text-gray-500`
              } `}
              onClick={() => setActiveTab("track")}
            >
              <Image
                src={activeTab === "track" ? PackSelected : Pack}
                alt="Track Parcel"
                width={20}
                height={20}
              />

              <span className="text-[16px] font-semibold">Track Parcel</span>
            </button>
          </div>
        </div>

        {/* PICKUP & DROP CARDS */}
        <div className="mt-4 p-2">
          {activeTab === "send" ? (
            <div className="space-y-4">
              {useNewUI ? (
                <>
                  <div onClick={handlePickupCardClick}>
                    <GoogleMapAutoSuggestion
                      apiKey={apiKey}
                      placeholder="Enter Pickup Location"
                      value={pickUpDetails}
                      onChange={setPickUpDetails}
                      onPinClick={() => setIsPickupMapOpen(true)}
                      iconColor="text-green-500"
                      isMobile={true}
                    />
                  </div>

                  <div onClick={handleDropCardClick}>
                    <GoogleMapAutoSuggestion
                      apiKey={apiKey}
                      placeholder="Enter Delivery Location"
                      value={dropDetails}
                      onChange={setDropDetails}
                      onPinClick={() => setIsDropMapOpen(true)}
                      iconColor="text-red-500"
                      isMobile={true}
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* OLD UI: INLINE AUTOCOMPLETE */}
                  <div>
                    <GoogleMapAutoSuggestion
                      apiKey={apiKey}
                      placeholder="Enter Pickup Location"
                      value={pickUpDetails}
                      onChange={setPickUpDetails}
                      onPinClick={() => setIsPickupMapOpen(true)}
                      iconColor="text-green-500"
                      isMobile={true}
                    />
                  </div>

                  <div>
                    <GoogleMapAutoSuggestion
                      apiKey={apiKey}
                      placeholder="Enter Delivery Location"
                      value={dropDetails}
                      onChange={setDropDetails}
                      onPinClick={() => setIsDropMapOpen(true)}
                      iconColor="text-red-500"
                      isMobile={true}
                    />
                  </div>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <p className="mb-2 text-sm font-semibold text-gray-700">
                  Tracking ID
                </p>

                <div className="relative">
                  <Package className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-orange-500" />

                  <input
                    type="text"
                    placeholder="Enter Tracking ID"
                    className="h-[56px] w-full rounded-2xl border border-gray-200 bg-[#F7F7F7] py-3 pl-12 pr-4 text-gray-900 outline-none placeholder:text-gray-400 focus:border-black focus:bg-white"
                    onChange={(e) => setOrderId(e.target.value)}
                    value={orderId}
                  />
                </div>
              </div>

              <div className="rounded-2xl bg-[#F7F7F7] p-3">
                <p className="text-xs leading-5 text-gray-500">
                  Enter last 7 characters of your tracking ID.
                </p>
              </div>
            </div>
          )}
        </div>
        </div>
        {/* END SCROLLABLE CONTENT */}
        </div>

        {/* FIXED CTA BUTTON AT BOTTOM */}
        <div className="flex-shrink-0 border-t border-gray-100 bg-white px-4 pb-4 pt-2">
          {/* TERMS & CONDITIONS */}
          <div className="mt-auto pb-4 pt-6 text-center">
            <p className="text-xs leading-5 text-gray-500">
              Read about{" "}
              <a
                onClick={() => setClickedInfo(true)}
                className="font-medium text-black underline underline-offset-2"
              >
                prohibited items
              </a>
            </p>

            <p className="mt-1 text-xs leading-5 text-gray-500">
              By continuing, you agree to our{" "}
              <a
                onClick={() => {
                  router.push("/terms-and-conditions");
                }}
                className="font-medium text-black underline underline-offset-2"
              >
                T&Cs
              </a>
            </p>
          </div>

          {/* CTA BUTTON */}
          {activeTab === "send" ? (
            <button
              onClick={() => handleNextClick()}
              className="w-full rounded-2xl bg-black py-4 text-base font-semibold text-white shadow-lg transition-all active:scale-[0.98]"
            >
              Next
            </button>
          ) : (
            <button
              onClick={() => {
                if (orderId.length !== 7) {
                  showNotification({
                    message: "Please enter a valid tracking ID",
                    type: "error",
                  });
                  return;
                }
                router.push("/track-order?orderId=" + orderId);
              }}
              className="w-full rounded-2xl bg-black py-4 text-base font-semibold text-white shadow-lg transition-all active:scale-[0.98] disabled:opacity-50"
            >
              Track Order
            </button>
          )}
        </div>

        {/* PROHIBITED ITEMS MODAL */}
        {clickedInfo && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
            onClick={() => setClickedInfo(false)}
          >
            <div
              className="relative w-full max-w-[650px] rounded-3xl bg-white p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* CLOSE */}
              <button
                onClick={() => setClickedInfo(false)}
                className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xl font-bold transition-all hover:bg-gray-200"
              >
                ×
              </button>

              {/* CONTENT */}
              <div className="max-h-[70vh] overflow-y-auto pr-2">
                <RestrictedItem />
              </div>

              {/* FOOTER */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setClickedInfo(false)}
                  className="rounded-2xl bg-black px-8 py-3 font-semibold text-white transition-all hover:bg-gray-800"
                >
                  Okay
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* LOCATION SELECTION BOTTOM SHEET (NEW UI ONLY) */}
      {useNewUI && (
        <AnimatePresence>
          {showLocationSheet && (
            <>
              {/* BACKDROP */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 bg-black/40"
                onClick={() => setShowLocationSheet(false)}
              />

            {/* BOTTOM SHEET */}
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 z-50 flex h-[100dvh] flex-col bg-white"
            >
              {/* HEADER */}
              <div className="flex items-center border-b border-gray-200 px-4 py-4">
                <button
                  onClick={() => setShowLocationSheet(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full transition-all active:bg-gray-100"
                >
                  <ArrowLeft className="h-5 w-5 text-black" />
                </button>

                <h2 className="ml-3 text-lg font-semibold text-black">
                  Where are you sending?
                </h2>
              </div>

              {/* LOCATION SEARCH FIELDS */}
              <div className="flex-1 overflow-y-auto px-4 py-6">
                <div className="space-y-4">
                  {/* PICKUP LOCATION SEARCH */}
                  <div className="relative z-20">
                    <p className="mb-2 px-1 text-xs font-semibold text-gray-500">
                      Pickup Location
                    </p>
                    <GoogleMapAutoSuggestion
                      apiKey={apiKey}
                      placeholder="Search pickup location"
                      value={pickUpDetails}
                      onChange={setPickUpDetails}
                      onPinClick={() => {
                        setIsPickupMapOpen(true);
                      }}
                      iconColor="text-green-500"
                      isMobile={true}
                      inSheet={true}
                      autoFocus={true}
                    />
                  </div>

                  {/* DELIVERY LOCATION SEARCH */}
                  <div className="relative z-10">
                    <p className="mb-2 px-1 text-xs font-semibold text-gray-500">
                      Delivery Location
                    </p>
                    <GoogleMapAutoSuggestion
                      apiKey={apiKey}
                      placeholder="Search delivery location"
                      value={dropDetails}
                      onChange={setDropDetails}
                      onPinClick={() => {
                        setIsDropMapOpen(true);
                      }}
                      iconColor="text-red-500"
                      isMobile={true}
                      inSheet={true}
                    />
                  </div>
                </div>
              </div>

              {/* NEXT BUTTON */}
              <div className="border-t border-gray-200 px-4 py-4">
                <button
                  onClick={() => {
                    if (!pickUpDetails.value || !dropDetails.value) {
                      showNotification({
                        message: "Please select pickup and drop locations",
                        type: "error",
                      });
                      return;
                    }
                    if (!authenticated) {
                      router.push("/user-login?home=true");
                      return;
                    }
                    setShowLocationSheet(false);
                    router.push("/delivery-details");
                  }}
                  className="w-full rounded-2xl bg-black py-4 text-base font-semibold text-white shadow-lg transition-all active:scale-[0.98]"
                >
                  Next
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      )}
    </>
  );
};
