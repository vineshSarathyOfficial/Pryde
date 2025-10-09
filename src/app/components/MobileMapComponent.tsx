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
    <div className="fixed inset-0 bg-white flex flex-col z-50">
      <Navbar />
      <div className="relative flex-grow">
        <div ref={mapRef} className="w-full h-full"></div>
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 bg-white rounded-full shadow-md z-10"
        >
          <X className="w-6 h-6" />
        </button>
        {/* Locate Me button */}
        <button
          onClick={() => {
            if (navigator.geolocation) {
              navigator.geolocation.getCurrentPosition(
                async (position) => {
                  const { latitude, longitude } = position.coords;
                  const newLatLng = new google.maps.LatLng(latitude, longitude);
                  if (map) {
                    map.setCenter(newLatLng);
                    map.setZoom(15); // Zoom in to the user's location
                  }
                  if (marker) {
                    marker.position = newLatLng;
                    setSelectedPosition(newLatLng);
                  }
                },
                (error) => {
                  console.error('Error getting current location:', error);
                }
              );
            } else {
              console.error('Geolocation is not supported by this browser.');
            }
          }}
          className="absolute bottom-4 right-4 p-3 bg-white rounded-full shadow-md z-10"
        >
          <Locate className="w-6 h-6" />
        </button>
      </div>
      <div className="bg-white p-4 shadow-lg">
        <h2 className="text-xl font-bold mb-2">
          {selectedAddress.split(',')[0] || 'Selected Location'}
        </h2>
        <p className="text-gray-600 text-sm mb-4">
          {selectedAddress}
        </p>
        <button
          onClick={handleConfirm}
          className="w-full py-3 bg-black text-white rounded-lg text-lg font-semibold"
        >
          Confirm
        </button>
      </div>
    </div>
  );
};

export default MobileMapComponent;
