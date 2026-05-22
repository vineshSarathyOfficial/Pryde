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
  <div className="flex h-[calc(100dvh-80px)] flex-col overflow-hidden bg-[#FAFAFA] px-4 pt-4">

    {/* HERO */}
    {/* <div className="rounded-[28px] px-2 py-2 text-white"> */}
      <div className="mb-4">
              <div className="mb-4 inline-flex rounded-full bg-[#F5F5F5] px-4 py-2 text-sm font-semibold text-black">
                SAME DAY DELIVERY
              </div>

              <h1 className="text-3xl font-bold leading-tight text-black">
       Door to Door
        <br />
        Courier Delivery
              </h1>

              <p className="mt-4 text-base leading-7 text-[#6F6F6F]">
Fast, secure and affordable delivery.
              </p>
            </div>
    {/* </div> */}

    {/* TABS */}
    <div className=" rounded-2xl bg-white p-2 shadow-sm">

      <div className="flex gap-2">

        {/* SEND */}
        <button
          className={`
            flex
            flex-1
            items-center
            justify-center

            gap-2

            rounded-2xl

            py-3

            text-sm
            font-semibold

            transition-all

            ${
              activeTab ===
              "send"
                ? `
                  bg-black
                  text-white
                `
                : `
                  text-gray-500
                `
            }
          `}
          onClick={() =>
            setActiveTab("send")
          }
        >
          <Image
            src={
              activeTab ===
              "send"
                ? ScootSelected
                : Scoot
            }
            alt="Send Parcel"
            width={20}
            height={20}
          />

          <span>Send</span>
        </button>

        {/* TRACK */}
        <button
          className={`
            flex
            flex-1
            items-center
            justify-center

            gap-2

            rounded-2xl

            py-3

            text-sm
            font-semibold

            transition-all

            ${
              activeTab ===
              "track"
                ? `
                  bg-black
                  text-white
                `
                : `
                  text-gray-500
                `
            }
          `}
          onClick={() =>
            setActiveTab("track")
          }
        >
          <Image
            src={
              activeTab ===
              "track"
                ? PackSelected
                : Pack
            }
            alt="Track Parcel"
            width={20}
            height={20}
          />

          <span>Track</span>
        </button>
      </div>
    </div>

    {/* MAIN CARD */}
    <div className="mt-4 flex-1  p-2 ">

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
          <div>
            {/* <p className="mb-2 text-sm font-semibold text-gray-700">
              Delivery Location
            </p> */}

            <GoogleMapAutoSuggestion
              apiKey={apiKey}
              placeholder="Enter Delivery Location"
              value={dropDetails}
              onChange={
                setDropDetails
              }
              onPinClick={() =>
                setIsDropMapOpen(
                  true
                )
              }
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

              <Package className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-orange-500" />

              <input
                type="text"
                placeholder="Enter Tracking ID"
                className="
                  h-[56px]
                  w-full

                  rounded-2xl

                  border
                  border-gray-200

                  bg-[#F7F7F7]

                  py-3
                  pl-12
                  pr-4

                  text-gray-900

                  placeholder-gray-400

                  outline-none

                  focus:border-black
                  focus:bg-white
                "
                onChange={(e) =>
                  setOrderId(
                    e.target.value
                  )
                }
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
    <div className="pb-4 pt-4">

      {activeTab === "send" ? (
        <button
          onClick={() =>
            handleNextClick()
          }
          className="
            w-full

            rounded-2xl

            bg-black

            py-4

            text-base
            font-semibold
            text-white

            shadow-lg

            transition-all

            active:scale-[0.98]
          "
        >
          Continue
        </button>
      ) : (
        <button
          onClick={() =>{
            if(orderId.length !== 7){
              showNotification({
                message: "Please enter a valid tracking ID",
                type: "error",
              });
              return;
            }
            router.push(
              "/track-order?orderId=" +
                orderId
            )
          }}
          className="
            w-full

            rounded-2xl

            bg-black

            py-4

            text-base
            font-semibold
            text-white

            shadow-lg

            transition-all

            active:scale-[0.98]

            disabled:opacity-50
          "
        >
          Track Order
        </button>
      )}
    </div>
  </div>
);
};
