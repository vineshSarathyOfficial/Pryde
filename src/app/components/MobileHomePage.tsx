'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { MapPin, Package } from 'lucide-react';
import Scoot from '../assests/scoot.png';
import Pack from '../assests/packl.png';
import ScootSelected from '../assests/scoot-selected.png';
import PackSelected from '../assests/pack-selected.png';
import { GoogleMapAutoSuggestion } from './GoogleMapAutoSuggestion';
import { MapLocationDetails } from '../store/useMapLocationStore';
import { useProfileStore } from '../store/useProfileStore';
import { showNotification } from './NotificationAlert';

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
  const [activeTab, setActiveTab] = useState('send');
  const router = useRouter();
  const [orderId, setOrderId] = useState('');
  const { authenticated } = useProfileStore();

  const handleNextClick = () => {
    if (!pickUpDetails.value || !dropDetails.value) {
      showNotification({
        message: 'Please select pickup and drop locations',
        type: 'error',
      });
      return;
    }
    if (!authenticated) {
      router.push('/user-login?home=true');
      return;
    }
    router.push('/delivery-details');
  };
  return (
    <div className="flex min-h-[calc(100dvh-80px)] flex-col bg-white p-4">
      {/* SCROLLABLE CONTENT */}
      <div className="flex-1 overflow-y-auto pb-4">
        {/* HERO */}
        <div className="mb-8 text-left">
          <p
            className="mt-8 text-gray-600"
            style={{ fontSize: "18px" }}
          >
            Same-Day Intra-City
          </p>

          <h1
            className="text-black"
            style={{
              fontSize: "35px",
              fontWeight: 700,
            }}
          >
            Door to Door
          </h1>

          <h1
            className="text-black"
            style={{
              fontSize: "35px",
              fontWeight: 700,
            }}
          >
            Courier Delivery
          </h1>
        </div>

        {/* TABS */}
        <div className="mb-8 flex gap-4">
          {/* SEND */}
          <button
            className={`flex w-1/2 items-center justify-center gap-2 rounded-2xl py-3 font-bold transition-all duration-300 ${activeTab === "send"
                ? "bg-black text-white shadow-md"
                : "border border-black bg-white text-black"
              }`}
            onClick={() =>
              setActiveTab("send")
            }
          >
            <Image
              src={
                activeTab === "send"
                  ? ScootSelected
                  : Scoot
              }
              alt="Send Parcel"
              width={24}
              height={24}
            />

            <span>Send Parcel</span>
          </button>

          {/* TRACK */}
          <button
            className={`flex w-1/2 items-center justify-center gap-2 rounded-2xl py-3 font-bold transition-all duration-300 ${activeTab === "track"
                ? "bg-black text-white shadow-md"
                : "border border-black bg-white text-black"
              }`}
            onClick={() =>
              setActiveTab("track")
            }
          >
            <Image
              src={
                activeTab === "track"
                  ? PackSelected
                  : Pack
              }
              alt="Track Parcel"
              width={24}
              height={24}
            />

            <span>Track Parcel</span>
          </button>
        </div>

        {/* SEND TAB */}
        {activeTab === "send" ? (
          <div className="space-y-4">
            {/* PICKUP */}
            <div className="relative">
              <GoogleMapAutoSuggestion
                apiKey={apiKey}
                placeholder="Enter Pickup Location"
                value={pickUpDetails}
                onChange={
                  setPickUpDetails
                }
                onPinClick={() =>
                  setIsPickupMapOpen(
                    true
                  )
                }
                iconColor="text-green-500"
                isMobile={true}
              />
            </div>

            {/* DROP */}
            <div className="relative">
              <GoogleMapAutoSuggestion
                apiKey={apiKey}
                placeholder="Enter Delivery Location"
                value={dropDetails}
                onChange={setDropDetails}
                onPinClick={() =>
                  setIsDropMapOpen(true)
                }
                iconColor="text-red-500"
                isMobile={true}
              />
            </div>
          </div>
        ) : (
          /* TRACK TAB */
          <div className="space-y-4">
            <div className="relative">
              <Package className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-orange-500" />

              <input
                type="text"
                placeholder="Enter Tracking ID"
                className="h-[56px] w-full rounded-2xl border border-gray-200 bg-[#F3F3F3] py-3 pl-10 pr-4 text-gray-900 placeholder-gray-500 outline-none focus:border-black"
                onChange={(e) =>
                  setOrderId(
                    e.target.value
                  )
                }
                value={orderId}
              />
            </div>

            <p className="text-xs text-gray-400">
              Enter last 7 characters
              of tracking ID
            </p>
          </div>
        )}
      </div>

      {/* FIXED CTA */}
      <div className="sticky bottom-0 bg-white pt-3">
        {activeTab === "send" ? (
          <button
            onClick={() =>
              handleNextClick()
            }
            className={`w-full rounded-2xl py-4 font-semibold text-white shadow-lg transition active:scale-[0.98] ${"bg-black"
              }`}
          >
            Next
          </button>
        ) : (
          <button
            disabled={
              orderId.length !== 7
            }
            onClick={() =>
              router.push(
                "/track-order?orderid=Pryde-" +
                orderId
              )
            }
            className={`w-full rounded-2xl py-4 font-semibold text-white shadow-lg transition active:scale-[0.98] bg-black
              `}
          >
            Track Order
          </button>
        )}
      </div>
    </div>
  );
};
