"use client";

import React, { useState, useEffect } from "react";
import {
  Package,
  MapPin,
  CheckCircle,
  Menu,
  X,
  User,
  Bell,
} from "lucide-react";
import Rider from "./assests/left-rider.svg";
import Lady from "./assests/right-lady.svg";
import Tick from "./assests/tick.svg";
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
import { toast } from "react-toastify";
import { showNotification } from "./components/NotificationAlert";
import { getSupabaseClient } from "../../lib/supabase";
import { chennaiCoords } from "./constant";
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

  useEffect(() => {
    // fetchUserData();
  }, []);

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
    type: string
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
        />
      ) : (
        <>
          <div className="hero-section-main overflow-hidden">
            <div className="container mx-auto px-6 py-8">
              {/* Hero Section */}
              <div className="hero-container text-center mb-12 animate-fade-in ">
                <Image
                  src={Rider}
                  alt="Rider"
                  className="rider-image w-full h-auto hidden lg:block"
                />
                <div className="hero-text">
                  <h2 className="text-lg text-black mb-2 sub-text">
                    RELIABLE INTER-CITY
                  </h2>
                  <h1 className="text-4xl text-black main-text mb-8 leading-tight">
                    DOOR TO DOOR
                    <br />
                    DELIVERY
                  </h1>
                  <div>
                    <div className="features">
                      <div>
                        <div className="feature">
                          <Image src={Tick} alt="Tick" /> Faster Pickup
                        </div>
                        <div className="feature">
                          <Image src={Tick} alt="Tick" /> SAFE PACKAGE
                        </div>
                      </div>
                      <div>
                        <div className="feature">
                          <Image src={Tick} alt="Tick" /> Sameday Delivery
                        </div>
                        <div className="feature">
                          <Image src={Tick} alt="Tick" /> AFFORDABLE COST
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <Image
                  src={Lady}
                  alt="Lady"
                  className="lady-image w-full h-auto hidden lg:block"
                  priority
                  sizes="(max-width: 768px) 0vw, (max-width: 1200px) 35vw, 430px"
                />
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-20 left-10 w-20 h-20 bg-orange-300 rounded-full opacity-20 animate-float"></div>
              <div
                className="absolute top-40 right-20 w-16 h-16 bg-yellow-300 rounded-full opacity-20 animate-float"
                style={{ animationDelay: "1s" }}
              ></div>
              <div
                className="absolute bottom-20 left-20 w-12 h-12 bg-orange-400 rounded-full opacity-20 animate-float"
                style={{ animationDelay: "2s" }}
              ></div>
              <div
                className="absolute bottom-40 right-10 w-24 h-24 bg-yellow-400 rounded-full opacity-20 animate-float"
                style={{ animationDelay: "0.5s" }}
              ></div>
            </div>
          </div>
          <div className="sample-bottom">
            {/* Service Tabs and Form */}
            <div className="service-form">
              <div className="service-div bg-white/95 rounded-2xl shadow-2xl animate-slide-up">
                {/* Tab Navigation */}
                <div className="flex mb-6 p-1 flex-wrap">
                  <button
                    className={`pryde-button transition-all duration-300 ${
                      activeTab === "send" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("send")}
                  >
                    {activeTab === "send" ? (
                      <Image src={ScootSelected} alt="" />
                    ) : (
                      <Image src={Scoot} alt="" />
                    )}
                    <span className="font-medium">Send Parcel</span>
                  </button>
                  <button
                    className={`pryde-button transition-all duration-300 ${
                      activeTab === "track" ? "active" : ""
                    }`}
                    onClick={() => setActiveTab("track")}
                  >
                    {activeTab === "send" ? (
                      <Image src={Pack} alt="" />
                    ) : (
                      <Image src={PackSelected} alt="" />
                    )}
                    <span className="font-medium">Track Parcel</span>
                  </button>
                </div>

                {/* Form Content */}
                {activeTab === "send" ? (
                  <div className="space-y-6">
                    <div className="flex relative w-full">
                      {GOOGLE_MAPS_API_KEY ? (
                        <>
                          <GoogleMapAutoSuggestion
                            apiKey={GOOGLE_MAPS_API_KEY}
                            placeholder="Enter Pickup Location"
                            iconColor="text-green-500"
                            value={pickUpDetails}
                            onChange={setPickUpDetails}
                            onPinClick={() => setIsPickupMapOpen(true)}
                          />
                          <GoogleMapAutoSuggestion
                            apiKey={GOOGLE_MAPS_API_KEY}
                            placeholder="Enter Drop Location"
                            iconColor="text-red-500"
                            value={dropDetails}
                            onChange={setDropDetails}
                            onPinClick={() => setIsDropMapOpen(true)}
                          />
                        </>
                      ) : (
                        <p className="text-red-500">
                          Google Maps API key is not configured. Please set it
                          up to use the location features.
                        </p>
                      )}
                      <button
                        disabled={!pickUpDetails.value || !dropDetails.value}
                        onClick={() => router.push("/delivery-details")}
                        className="booking-btn disabled:opacity-50 disabled:pointer-events-none"
                      >
                        Confirm
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="flex relative w-full">
                      <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-500 w-5 h-5" />
                      <input
                        type="text"
                        placeholder={"Enter Tracking ID"}
                        className="h-[56px] pl-10 pr-4 py-3 w-full rounded-md bg-[#F3F3F3] border-none focus:outline-none text-gray-900 placeholder-gray-500"
                      />

                      <button className="booking-btn">Confirm</button>
                    </div>
                  </div>
                )}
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
            onClose={() => setIsPickupMapOpen(false)}
            onLocationSelect={(address, lat, lng) =>
              handleMapLocationSelect(
                address,
                lat,
                lng,
                setPickUpDetails,
                "pickUp"
              )
            }
            apiKey={GOOGLE_MAPS_API_KEY}
            lat={pickUpDetails.latitude}
            lng={pickUpDetails.longitude}
            polygons={[chennaiCoords]} // Pass Chennai coordinates for pickup
          />
          <MapPopup
            isOpen={isDropMapOpen}
            onClose={() => setIsDropMapOpen(false)}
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
    </div>
  );
}
