'use client';

import React, { useEffect, useRef, useState } from 'react';
import { X, Locate } from 'lucide-react';
import { getGoogleMapsLoader } from '../services/googleMapsLoader';
import Navbar from './Navbar';

interface MobileMapComponentProps {
  isOpen: boolean;
  onClose: () => void;
  onLocationSelect: (address: string, lat: number, lng: number) => void;
  apiKey: string;
  lat?: number;
  lng?: number;
}

const MobileMapComponent: React.FC<MobileMapComponentProps> = ({ isOpen, onClose, onLocationSelect, apiKey, lat, lng }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [marker, setMarker] = useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const [selectedPosition, setSelectedPosition] = useState<google.maps.LatLng | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<string>('Loading address...');


  useEffect(() => {
    if (!isOpen) return;

    const initializeMap = async () => {
      if (!mapRef.current || !apiKey) return;

      const loader = getGoogleMapsLoader(apiKey);

      try {
        await loader.load();
        const { Map } = (await google.maps.importLibrary('maps')) as google.maps.MapsLibrary;
        const { AdvancedMarkerElement } = (await google.maps.importLibrary(
          'marker',
        )) as google.maps.MarkerLibrary;

        const defaultLocation = { lat: 13.0827, lng: 80.2707 }; // Chennai
        const mapInstance = new Map(mapRef.current, {
          center: { lat: lat || 13.0827, lng: lng || 80.2707 },
          zoom: lat && lng ? 18 : 12,
          mapId: 'DEMO_MAP_ID',
          disableDefaultUI: true, // Hide default UI controls
        });

        const markerInstance = new AdvancedMarkerElement({
          map: mapInstance,
          position: { lat: lat || 13.0827, lng: lng || 80.2707 },
          gmpDraggable: true,
        });

        mapInstance.addListener('click', (e: google.maps.MapMouseEvent) => {
          if (e.latLng && markerInstance) {
            markerInstance.position = e.latLng;
            setSelectedPosition(e.latLng);
          }
        });

        setMap(mapInstance);
        setMarker(markerInstance);
        setSelectedPosition(new google.maps.LatLng(lat || defaultLocation.lat, lng || defaultLocation.lng));
      } catch (error) {
        console.error('Failed to load Google Maps', error);
      }
    };

    initializeMap();

    return () => {
      if (marker) marker.map = null;
      setMap(null);
      setMarker(null);
    };
  }, [isOpen, apiKey]);

  useEffect(() => {
    if (marker) {
      const listener = marker.addListener('dragend', () => {
        if (marker.position) {
          const newPosition = new google.maps.LatLng(
            (marker.position as google.maps.LatLngLiteral).lat,
            (marker.position as google.maps.LatLngLiteral).lng
          );
          setSelectedPosition(newPosition);
        }
      });
      return () => listener.remove();
    }
  }, [marker]); // Removed selectedAddress from dependencies as it's updated in another useEffect

  useEffect(() => {
    const updateAddress = async () => {
      if (selectedPosition) {
        const geocoder = new google.maps.Geocoder();
        try {
          const response = await geocoder.geocode({ location: selectedPosition });
          if (response.results[0]) {
            setSelectedAddress(response.results[0].formatted_address);
          } else {
            setSelectedAddress('Address not found');
          }
        } catch (error) {
          console.error('Geocoding error:', error);
          setSelectedAddress('Error getting address');
        }
      }
    };
    updateAddress();
  }, [selectedPosition]);

  const handleConfirm = () => {
    if (selectedPosition && selectedAddress) {
      onLocationSelect(
        selectedAddress,
        selectedPosition.lat(),
        selectedPosition.lng()
      );
      onClose();
    }
  };

  if (!isOpen) return null;

return (
  <div className="fixed inset-0 z-50 overflow-hidden bg-black">

    {/* MAP */}
    <div
      ref={mapRef}
      className="absolute inset-0"
    />

    {/* TOP CONTROLS */}
    <div className="absolute left-4 right-4 top-4 z-20 flex items-center justify-between">

      {/* CLOSE */}
      <button
        onClick={onClose}
        className="
          flex
          h-12
          w-12
          items-center
          justify-center

          rounded-2xl

          bg-white/90

          shadow-xl

          backdrop-blur-md
        "
      >
        <X className="h-5 w-5 text-black" />
      </button>

      {/* LOCATE */}
      <button
        onClick={() => {
          if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
              async (
                position
              ) => {
                const {
                  latitude,
                  longitude,
                } =
                  position.coords;

                const newLatLng =
                  new google.maps.LatLng(
                    latitude,
                    longitude
                  );

                if (map) {
                  map.setCenter(
                    newLatLng
                  );

                  map.setZoom(
                    15
                  );
                }

                if (marker) {
                  marker.position =
                    newLatLng;

                  setSelectedPosition(
                    newLatLng
                  );
                }
              }
            );
          }
        }}
        className="
          flex
          h-12
          w-12
          items-center
          justify-center

          rounded-2xl

          bg-black

          text-white

          shadow-2xl
        "
      >
        <Locate className="h-5 w-5" />
      </button>
    </div>

    {/* BOTTOM SHEET */}
    <div
      className="
        absolute
        bottom-0
        left-0
        right-0

        z-20

        rounded-t-[32px]

        bg-white

        px-5
        pb-8
        pt-4

        shadow-[0_-10px_40px_rgba(0,0,0,0.12)]
      "
    >
      {/* HANDLE */}
      <div className="mb-4 flex justify-center">
        <div className="h-1.5 w-14 rounded-full bg-gray-300" />
      </div>

      {/* LABEL */}
      <p className="text-xs font-semibold uppercase tracking-[1.5px] text-gray-400">
        Selected Location
      </p>

      {/* TITLE */}
      <h2 className="mt-2 line-clamp-1 text-[22px] font-bold leading-7 text-black">
        {selectedAddress
          .split(",")[0]
          ?.trim() ||
          "Selected Location"}
      </h2>

      {/* ADDRESS */}
      <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
        {selectedAddress}
      </p>

      {/* CTA */}
      <button
        onClick={handleConfirm}
        className="
          mt-5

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
        Confirm Location
      </button>
    </div>
  </div>
);
};

export default MobileMapComponent;
