"use client";

import React, { useState } from "react";
import { Package } from "lucide-react";
import Rider from "./assests/gpt/ryder.png";
import Lady from "./assests/gpt/delivery-perosn.png";
import Image from "next/image";
import Pack from "./assests/packl.svg";
import PackSelected from "./assests/pack-selected.svg";
import Scoot from "./assests/scoot.svg";
import ScootSelected from "./assests/scoot-selected.svg";
import MapPopup from "./components/MapPopup";
import { GoogleMapAutoSuggestion } from "./components/GoogleMapAutoSuggestion";
import { useMobileCheck } from "./hooks/useMobileCheck";
import { MobileHomePage } from "./components/MobileHomePage";
import { useRouter } from "next/navigation";
import { useMapLocationStore } from "./store/useMapLocationStore";
import { MapLocationDetails } from "./store/useMapLocationStore";
import { useProfileStore } from "./store/useProfileStore";
import { checkPincode, extractPostcodeFromString } from "./utils/utils";
import { showNotification } from "./components/NotificationAlert";
import RestrictedItem from "./order-details/components/RestrictedItem";
// import { getSupabaseClient } from '../../lib/supabase';

// Approx polygon for Trichy
const trichyCoords = [
  { lat: 10.85, lng: 78.6 },
  { lat: 10.85, lng: 78.8 },
  { lat: 10.7, lng: 78.8 },
  { lat: 10.7, lng: 78.6 },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("send");
  const [isPickupMapOpen, setIsPickupMapOpen] = useState(false);
  const [isDropMapOpen, setIsDropMapOpen] = useState(false);
  const [showLocationSheet, setShowLocationSheet] = useState(false);
  const [clickedInfo, setClickedInfo] = useState(false);
  const [orderId, setOrderId] = useState("");

  const GOOGLE_MAPS_API_KEY = process.env
    .NEXT_PUBLIC_GOOGLE_MAP_API_KEY as string;
  const {
    pickUpDetails,
    setPickUpDetails,
    dropDetails,
    setDropDetails,
    reset,
  } = useMapLocationStore();
  const { setProfile } = useProfileStore();

  // const fetchUserData = async () => {
  //   const supabase = getSupabaseClient();
  //     const data = await supabase.auth.signInWithOtp({
  //   email: 'valid.email@supabase.io',
  //   options: {
  //     // set this to false if you do not want the user to be automatically signed up
  //     shouldCreateUser: false,
  //     // emailRedirectTo: 'https://example.com/welcome',
  //   },
  // })
  // console.log(data)
  // }

  const { authenticated } = useProfileStore();
  // console.log(pickUpDetails)

  const isMobile = useMobileCheck();
  const router = useRouter();
  // console.log(pickUpDetails, dropDetails)
  const emptyMapDetails = {
    label: "",
    address: "",
    latitude: 0,
    longitude: 0,
    locationLink: "",
    value: "",
    pincode: "",
  };

  const handleMapLocationSelect = (
    address: string,
    lat: number,
    lng: number,
    setLocationDetails: (details: Partial<MapLocationDetails>) => void,
    type: string,
  ) => {
    const locationLink = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}&query_place_id=`; // Generic link for map pin
    const pincode = extractPostcodeFromString(address);
    if (checkPincode(pincode)) {
      if (type === "drop") {
        setDropDetails(emptyMapDetails);
      } else {
        setPickUpDetails(emptyMapDetails);
      }

      showNotification({
        message:
          "Our service is not available to your pincode. Please try a different pincode.",
        type: "error",
      });
    } else {
      setLocationDetails({
        label: address,
        address: address,
        latitude: lat,
        longitude: lng,
        locationLink: locationLink,
        value: address, // Storing address in value for consistency
      });
    }
  };

  return (
    <div className="landing-page">
      {isMobile ? (
        <MobileHomePage
          pickUpDetails={pickUpDetails}
          dropDetails={dropDetails}
          setPickUpDetails={setPickUpDetails}
          setDropDetails={setDropDetails}
          setIsPickupMapOpen={setIsPickupMapOpen}
          setIsDropMapOpen={setIsDropMapOpen}
          apiKey={GOOGLE_MAPS_API_KEY}
          showLocationSheet={showLocationSheet}
          setShowLocationSheet={setShowLocationSheet}
        />
      ) : (
        <>
          {/* Hero Section with Background Images */}
          <div className="relative h-[calc(100vh-80px)] overflow-hidden bg-[#F4FBF6]">
            {/* Background Images - Absolute Positioned */}
            <div className="pointer-events-none absolute inset-0">
              {/* Left Rider - Bottom Left */}
              <div className="absolute top-[3%] left-8 hidden lg:block">
                <Image
                  src={Rider}
                  alt="Rider"
                  className="animate-fade-in h-auto w-[350px] opacity-80"
                />
              </div>

              {/* Right Lady - Top Right */}
              <div className="absolute top-[-5%] right-8 hidden lg:block">
                <Image
                  src={Lady}
                  alt="Lady"
                  className="animate-fade-in h-auto w-[350px] opacity-80"
                  priority
                  sizes="(max-width: 1200px) 35vw, 430px"
                />
              </div>
            </div>

            {/* Main Content - Layered on Top */}
            <div className="relative z-10 flex h-full flex-col items-center px-6 py-8">
              {/* Hero Content - Top Section */}
              <div className="w-full max-w-3xl space-y-6 text-center">
                {/* Badge */}
                <div className="inline-flex rounded-full border-2 border-[#16A34A] bg-white px-6 py-2.5 text-[11px] font-bold tracking-wider text-[#16A34A] shadow-md">
                  CHENNAI&apos;s MOST AFFORDABLE
                </div>

                {/* Main Heading */}
                <h1 className="text-5xl leading-[1.1] font-bold tracking-tight text-black lg:text-6xl">
                  Door to Door
                  <br />
                  <span className="text-[#16A34A]">Courier Delivery.</span>
                </h1>

                {/* Subheading */}
                <p className="mx-auto pb-2 text-lg leading-relaxed text-black">
                  Doorstep Pickup, Same-Day Delivery, Safe Secured & On Time
                  Delivery.
                </p>

                {/* Features Grid */}
                {/* <div className="mx-auto flex items-center justify-center gap-3 pt-6">
                  <div className="group flex items-center gap-2.5 rounded-full border-2 border-green-100 bg-white/95 px-5 py-2.5 shadow-sm backdrop-blur-sm transition-all hover:border-green-200 hover:shadow-md">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-50 transition-colors group-hover:bg-green-100">
                      <Image src={Tick} alt="Tick" className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">
                      Faster Pickup
                    </span>
                  </div>
                  <div className="group flex items-center gap-2.5 rounded-full border-2 border-green-100 bg-white/95 px-5 py-2.5 shadow-sm backdrop-blur-sm transition-all hover:border-green-200 hover:shadow-md">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-50 transition-colors group-hover:bg-green-100">
                      <Image src={Tick} alt="Tick" className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">
                      Safe Package
                    </span>
                  </div>
                  <div className="group flex items-center gap-2.5 rounded-full border-2 border-green-100 bg-white/95 px-5 py-2.5 shadow-sm backdrop-blur-sm transition-all hover:border-green-200 hover:shadow-md">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-50 transition-colors group-hover:bg-green-100">
                      <Image src={Tick} alt="Tick" className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">
                      Same-Day Delivery
                    </span>
                  </div>
                  <div className="group flex items-center gap-2.5 rounded-full border-2 border-green-100 bg-white/95 px-5 py-2.5 shadow-sm backdrop-blur-sm transition-all hover:border-green-200 hover:shadow-md">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-green-50 transition-colors group-hover:bg-green-100">
                      <Image src={Tick} alt="Tick" className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-semibold text-gray-800">
                      Affordable Cost
                    </span>
                  </div>
                </div> */}
              </div>

              {/* Service Card - Bottom Section */}
              <div className="w-full max-w-4xl pb-6">
                <div className="animate-slide-up rounded-3xl bg-white/95 p-8 shadow-2xl backdrop-blur-sm">
                  {/* Tab Navigation */}
                  <div className="mb-6 inline-flex w-full gap-3 rounded-2xl bg-gray-50 p-2">
                    <button
                      className={`flex flex-1 items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold transition-all ${
                        activeTab === "send"
                          ? "bg-black text-white shadow-lg"
                          : "text-gray-500 hover:bg-gray-100"
                      }`}
                      onClick={() => setActiveTab("send")}
                    >
                      <Image
                        src={activeTab === "send" ? ScootSelected : Scoot}
                        alt="Send Parcel"
                        width={20}
                        height={20}
                      />
                      <span>Send Parcel</span>
                    </button>
                    <button
                      className={`flex flex-1 items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold transition-all ${
                        activeTab === "track"
                          ? "bg-black text-white shadow-lg"
                          : "text-gray-500 hover:bg-gray-100"
                      }`}
                      onClick={() => setActiveTab("track")}
                    >
                      <Image
                        src={activeTab === "track" ? PackSelected : Pack}
                        alt="Track Parcel"
                        width={20}
                        height={20}
                      />
                      <span>Track Parcel</span>
                    </button>
                  </div>

                  {/* Form Content */}
                  {activeTab === "send" ? (
                    <div className="space-y-5">
                      {GOOGLE_MAPS_API_KEY ? (
                        <>
                          {/* Desktop: Horizontal Layout for Auto-suggestions */}
                          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div className="relative">
                              <GoogleMapAutoSuggestion
                                apiKey={GOOGLE_MAPS_API_KEY}
                                placeholder="Enter Pickup Location"
                                iconColor="text-green-500"
                                value={pickUpDetails}
                                onChange={setPickUpDetails}
                                onPinClick={() => setIsPickupMapOpen(true)}
                              />
                            </div>
                            <div className="relative">
                              <GoogleMapAutoSuggestion
                                apiKey={GOOGLE_MAPS_API_KEY}
                                placeholder="Enter Drop Location"
                                iconColor="text-red-500"
                                value={dropDetails}
                                onChange={setDropDetails}
                                onPinClick={() => setIsDropMapOpen(true)}
                              />
                            </div>
                          </div>
                          <div className="flex justify-center pt-2">
                            <button
                              onClick={() => {
                                if (
                                  !pickUpDetails.value ||
                                  !dropDetails.value
                                ) {
                                  showNotification({
                                    message:
                                      "Please select pickup and drop locations",
                                    type: "error",
                                  });
                                  return;
                                }
                                if (!authenticated) {
                                  router.push("/user-login?home=true");
                                  return;
                                }
                                router.push("/delivery-details");
                              }}
                              className="min-w-[280px] rounded-2xl bg-black px-12 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-gray-800 hover:shadow-xl active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50"
                            >
                              Next
                            </button>
                          </div>
                        </>
                      ) : (
                        <div className="rounded-2xl bg-red-50 p-4">
                          <p className="text-center text-sm text-red-600">
                            Google Maps API key is not configured. Please set it
                            up to use the location features.
                          </p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <div className="space-y-3">
                        <label className="block text-sm font-semibold text-gray-700">
                          Tracking ID
                        </label>
                        <div className="relative">
                          <Package className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-orange-500" />
                          <input
                            type="text"
                            placeholder="Enter Tracking ID"
                            value={orderId}
                            onChange={(e) => setOrderId(e.target.value)}
                            className="h-14 w-full rounded-2xl border-2 border-gray-200 bg-gray-50 py-3 pr-4 pl-12 text-base text-gray-900 transition-all outline-none placeholder:text-gray-400 focus:border-black focus:bg-white"
                          />
                        </div>
                        <div className="rounded-xl bg-gray-50 p-3.5">
                          <p className="text-xs leading-relaxed text-gray-500">
                            Enter last 7 characters of your tracking ID.
                          </p>
                        </div>
                      </div>
                      <div className="flex justify-center pt-2">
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
                          className="min-w-[280px] rounded-2xl bg-black px-12 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-gray-800 hover:shadow-xl active:scale-[0.98]"
                        >
                          Track Order
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* TERMS & CONDITIONS */}
              <div className="mt-auto pt-6 pb-4 text-center">
                <p className="text-xs leading-5 text-gray-500">
                  Read about{" "}
                  <a
                    onClick={() => setClickedInfo(true)}
                    className="cursor-pointer font-medium text-black underline underline-offset-2"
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
                    className="cursor-pointer font-medium text-black underline underline-offset-2"
                  >
                    T&Cs
                  </a>
                </p>
              </div>
            </div>
          </div>
        </>
      )}
      {/* Map Popups */}
      {GOOGLE_MAPS_API_KEY && (
        <>
          <MapPopup
            isOpen={isPickupMapOpen}
            onClose={() => {
              setIsPickupMapOpen(false);
            }}
            onLocationSelect={(address, lat, lng) =>
              handleMapLocationSelect(
                address,
                lat,
                lng,
                setPickUpDetails,
                "pickUp",
              )
            }
            apiKey={GOOGLE_MAPS_API_KEY}
            lat={pickUpDetails.latitude}
            lng={pickUpDetails.longitude}
            // polygons={[chennaiCoords]}
          />
          <MapPopup
            isOpen={isDropMapOpen}
            onClose={() => {
              setIsDropMapOpen(false);
            }}
            onLocationSelect={(address, lat, lng) =>
              handleMapLocationSelect(address, lat, lng, setDropDetails, "drop")
            }
            apiKey={GOOGLE_MAPS_API_KEY}
            // polygons={[trichyCoords]} // Pass Trichy coordinates for drop
            lat={dropDetails.latitude}
            lng={dropDetails.longitude}
          />
        </>
      )}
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
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-xl font-bold transition-all hover:bg-gray-200"
            >
              ×
            </button>

            {/* CONTENT */}
            <div className="max-h-[80vh] overflow-y-auto pr-2">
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
  );
}
