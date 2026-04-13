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
      return;
    }
    if (!authenticated) {
      router.push('/user-login?home=true');
      return;
    }
    router.push('/delivery-details');
  };
  return (
    <div className="p-4 bg-white flex flex-col h-[calc(100vh-180px)]">
      <div className='overflow-y-auto flex-grow'>
        
      <div className="text-left mb-8">
        <p className="text-gray-600 mt-8" style={{fontSize:'18px'}}>Same-Day Intra-City</p>
        <h1 className="text-3xl font-bold text-black" style={{fontSize:'35px', fontWeight:700}}>Door to Door</h1>
        <h1 className="text-3xl font-bold text-black" style={{fontSize:'35px', fontWeight:700}}>Courier Delivery</h1>
      </div>

      <div className="flex justify-center gap-4 mb-8">
        <button
          className={`flex items-center font-bold justify-center gap-2 w-1/2 py-3 rounded-lg transition-all duration-300 ${
            activeTab === 'send'
              ? 'bg-black text-white'
              : 'bg-white text-black border border-black'
          }`}
          onClick={() => setActiveTab('send')}
        >
          <Image src={activeTab === 'send' ? ScootSelected : Scoot} alt="Send Parcel" width={24} height={24} />
          <span>Send Parcel</span>
        </button>
        <button
          className={`flex items-center font-bold  justify-center gap-2 w-1/2 py-3 rounded-lg transition-all duration-300 ${
            activeTab === 'track'
              ? 'bg-black text-white'
              : 'bg-white text-black border border-black'
          }`}
          onClick={() => setActiveTab('track')}
        >
          <Image src={activeTab === 'track' ? PackSelected : Pack} alt="Track Parcel" width={24} height={24} />
          <span>Track Parcel</span>
        </button>
      </div>

      {activeTab === 'send' ? (
        <div className="space-y-3 flex-grow">
          <div className="relative">
            {/* <MapPin className="absolute text-green-500 left-3 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full" /> */}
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
          <div className="relative">
            {/* <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-3 h-3 rounded-full text-red-500" /> */}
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
        </div>
      ) : (
        <div className="space-y-3 flex-grow">
          <div className="relative">
            <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 text-orange-500 w-5 h-5" />
            <input
              type="text"
              placeholder="Enter Tracking ID(Last 7 alphanumeric)"
              className="w-full h-[56px] pl-10 pr-4 py-3 rounded-lg bg-[#F3F3F3] border-none focus:outline-none text-gray-900 placeholder-gray-500"
              onChange={(e) => setOrderId(e.target.value)}
              value={orderId}
            />
          </div>
        </div>
      )}
      </div>
      {activeTab === 'send' ? (
        <button  disabled={!pickUpDetails.value || !dropDetails.value} onClick={() => handleNextClick()} className={`w-full bg-black text-white py-4 rounded-lg mt-auto font-semibold ${!pickUpDetails.value || !dropDetails.value ? 'cursor-not-allowed' : ''}`}>
          Next
        </button>
      ) : (
        <button  disabled={orderId.length !== 7} onClick={() => router.push('/track-order?orderid=Pryde-' + orderId)} className={`w-full bg-black text-white py-4 rounded-lg mt-auto font-semibold ${orderId.length !== 7 ? 'cursor-not-allowed' : ''}`}>
          Track Order
        </button>
      )}
    </div>);
};
