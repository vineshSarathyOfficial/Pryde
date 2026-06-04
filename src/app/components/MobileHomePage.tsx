"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Package } from "lucide-react";
import Scoot from "../assests/scoot.png";
import Pack from "../assests/packl.png";
import ScootSelected from "../assests/scoot-selected.png";
import PackSelected from "../assests/pack-selected.png";
import { GoogleMapAutoSuggestion } from "./GoogleMapAutoSuggestion";
import { MapLocationDetails } from "../store/useMapLocationStore";
import { useProfileStore } from "../store/useProfileStore";
import { showNotification } from "./NotificationAlert";
// import PackageDimesionNew from "../assests/gpt/box_dimensions.png";
import RestrictedItem from "../order-details/components/RestrictedItem";

interface MobileHomePageProps {
  pickUpDetails: MapLocationDetails;
  dropDetails: MapLocationDetails;
  setPickUpDetails: (details: Partial<MapLocationDetails>) => void;
  setDropDetails: (details: Partial<MapLocationDetails>) => void;
  setIsPickupMapOpen: (isOpen: boolean) => void;
  setIsDropMapOpen: (isOpen: boolean) => void;
  apiKey: string;
}

export const MobileHomePage: React.FC<MobileHomePageProps> = ({
  pickUpDetails,
  dropDetails,
  setPickUpDetails,
  setDropDetails,
  setIsPickupMapOpen,
  setIsDropMapOpen,
  apiKey,
}) => {
  const [activeTab, setActiveTab] = useState("send");
  const router = useRouter();
  const [orderId, setOrderId] = useState("");
  const { authenticated } = useProfileStore();
  const [clickedInfo, setClickedInfo] = useState(false);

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
  return (
    <div className="flex h-[calc(100dvh-80px)] flex-col overflow-hidden bg-white px-4 pt-4">
      {/* HERO */}
      {/* <div className="rounded-[28px] px-2 py-2 text-white"> */}
      <div className="mb-4">
        <div className="mb-4 inline-flex rounded-full bg-[#F5F5F5] px-4 py-2 text-sm font-semibold text-black">
          SAME-DAY INTRA-CITY
        </div>

        <h1 className="text-[35px] leading-tight font-bold text-black">
          Door to Door
          <br />
          Courier Delivery
        </h1>
      </div>
      {/* </div> */}
      {/* TABS */}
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
      {/* MAIN CARD */}
      <div className="mt-4 flex-1 p-2">
        {activeTab === "send" ? (
          <div className="space-y-4">
            {/* PICKUP */}
            <div>
              {/* <p className="mb-2 text-sm font-semibold text-gray-700">
              Pickup Location
            </p> */}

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

            {/* DROP */}
            <div>
              {/* <p className="mb-2 text-sm font-semibold text-gray-700">
              Delivery Location
            </p> */}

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

            {/* SMALL INFO */}
            {/* <div className="rounded-2xl bg-[#F7F7F7] p-3">
            <p className="text-xs leading-5 text-gray-500">
              Pickup within 30 mins after booking.
            </p>
          </div> */}
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <p className="mb-2 text-sm font-semibold text-gray-700">
                Tracking ID
              </p>

              <div className="relative">
                <Package className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-orange-500" />

                <input
                  type="text"
                  placeholder="Enter Tracking ID"
                  className="h-[56px] w-full rounded-2xl border border-gray-200 bg-[#F7F7F7] py-3 pr-4 pl-12 text-gray-900 placeholder-gray-400 outline-none focus:border-black focus:bg-white"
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
      {/* CTA */}
      <div className="pt-4 pb-4">
        {/* TERMS & CONDITIONS */}
        <div className="mt-auto pt-6 pb-4 text-center">
          <p className="text-xs leading-5 text-gray-500">
            Read about{" "}
            <a
              // href="/prohibited-items"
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

            {/* TITLE */}
            {/* <h2 className="mb-5 text-2xl font-bold">Package Information</h2> */}

            {/* CONTENT */}
            <div className="max-h-[70vh] overflow-y-auto pr-2">
              {/* <div className="flex flex-col items-center">
                <Image
                  src={PackageDimesionNew}
                  className={`w-[80%]`}
                  alt={"dimenstion"}
                />
                <span className="text-center text-[15px] text-[#808080]">
                  Package should not exceed selected <br />
                  weight, Maximum package dimensions allowed <br />L 40 x W 40 x
                  H 40 cm only.
                </span>
              </div> */}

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
};
