"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, Locate } from "lucide-react";
import { getGoogleMapsLoader } from "../services/googleMapsLoader";
import { useMobileCheck } from "../hooks/useMobileCheck";
import MobileMapComponent from "./MobileMapComponent";

interface MapPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onLocationSelect: (address: string, lat: number, lng: number) => void;
  apiKey: string;
  polygons?: google.maps.LatLngLiteral[][]; // Added prop for polygons
  lat?: number;
  lng?: number;
}

const MapPopup: React.FC<MapPopupProps> = ({
  isOpen,
  onClose,
  onLocationSelect,
  apiKey,
  polygons,
  lat,
  lng,
}) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [marker, setMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);
  const [selectedPosition, setSelectedPosition] =
    useState<google.maps.LatLng | null>(null);
  const [selectedAddress, setSelectedAddress] = useState<string>("");
  const isMobile = useMobileCheck();
  const polygonInstances = useRef<google.maps.Polygon[]>([]); // To store polygon instances

  useEffect(() => {
    if (!isOpen || isMobile) return; // Do not initialize map if on mobile

    const initializeMap = async () => {
      if (!mapRef.current || !apiKey) return;

      const loader = getGoogleMapsLoader(apiKey);

      try {
        await loader.load();
        const { Map } = (await google.maps.importLibrary(
          "maps",
        )) as google.maps.MapsLibrary;
        const { AdvancedMarkerElement } = (await google.maps.importLibrary(
          "marker",
        )) as google.maps.MarkerLibrary;

        const defaultLocation = { lat: lat || 13.0827, lng: lng || 80.2707 }; // Chennai default
        let zoomLevel = 12;
        if (lat && lng) {
          zoomLevel = 18;
        }
        const mapInstance = new Map(mapRef.current, {
          center: defaultLocation,
          zoom: zoomLevel,
          mapId: "DEMO_MAP_ID",
        });

        const markerInstance = new AdvancedMarkerElement({
          map: mapInstance,
          position: defaultLocation,
          gmpDraggable: true,
        });

        mapInstance.addListener("click", (e: google.maps.MapMouseEvent) => {
          if (e.latLng && markerInstance) {
            markerInstance.position = e.latLng;
            setSelectedPosition(e.latLng);
          }
        });

        setMap(mapInstance);
        setMarker(markerInstance);
        setSelectedPosition(
          new google.maps.LatLng(defaultLocation.lat, defaultLocation.lng),
        );

        // Draw polygons if provided
        if (polygons && polygons.length > 0) {
          polygons.forEach((polygonCoords) => {
            const polygon = new google.maps.Polygon({
              paths: polygonCoords,
              strokeColor: "#FF0000", // Example color, can be made configurable
              strokeOpacity: 0.8,
              strokeWeight: 2,
              fillColor: "#FF0000", // Example color, can be made configurable
              fillOpacity: 0.15,
              map: mapInstance,
            });
            polygonInstances.current.push(polygon);
          });
        }
      } catch (error) {
        console.error("Failed to load Google Maps", error);
      }
    };

    initializeMap();

    return () => {
      if (marker) marker.map = null;
      setMap(null);
      setMarker(null);
      // Clean up polygons
      polygonInstances.current.forEach((polygon) => polygon.setMap(null));
      polygonInstances.current = [];
    };
  }, [isOpen, apiKey, polygons]); // Added polygons to dependency array

  useEffect(() => {
    if (marker) {
      const listener = marker.addListener("dragend", () => {
        if (marker.position) {
          const newPosition = new google.maps.LatLng(
            (marker.position as google.maps.LatLngLiteral).lat,
            (marker.position as google.maps.LatLngLiteral).lng,
          );
          setSelectedPosition(newPosition);
        }
      });
      return () => listener.remove();
    }
  }, [marker, isMobile]);

  useEffect(() => {
    if (selectedPosition) {
      const geocoder = new google.maps.Geocoder();
      geocoder.geocode({ location: selectedPosition }, (results, status) => {
        if (status === "OK") {
          if (results && results[0]) {
            setSelectedAddress(results[0].formatted_address);
          } else {
            setSelectedAddress("Address not found.");
          }
        } else {
          console.error("Geocoder failed due to: " + status);
          setSelectedAddress("Could not retrieve address.");
        }
      });
    }
  }, [selectedPosition]);

  const handleConfirm = () => {
    if (selectedPosition && selectedAddress) {
      onLocationSelect(
        selectedAddress,
        selectedPosition.lat(),
        selectedPosition.lng(),
      );
      onClose();
    }
  };

  if (!isOpen) return null;

  if (isMobile) {
    return (
      <MobileMapComponent
        isOpen={isOpen}
        onClose={onClose}
        onLocationSelect={onLocationSelect}
        apiKey={apiKey}
        lat={lat}
        lng={lng}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black bg-opacity-50">
      <div className="flex max-h-[80vh] w-full max-w-3xl flex-col rounded-xl bg-white p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold">Select Location</h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 transition-colors hover:bg-gray-100"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div ref={mapRef} className="mb-4 h-[400px] w-full rounded-lg"></div>
        <div className="mb-4">
          <p className="font-semibold text-gray-700">Selected Address:</p>
          <p className="text-gray-600">
            {selectedAddress || "Move the marker to select an address..."}
          </p>
        </div>
        <div className="mb-4 flex items-center justify-between">
          <button
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                  async (position) => {
                    const { latitude, longitude } = position.coords;
                    const newLatLng = new google.maps.LatLng(
                      latitude,
                      longitude,
                    );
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
                    console.error("Error getting current location:", error);
                  },
                );
              } else {
                console.error("Geolocation is not supported by this browser.");
              }
            }}
            className="flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2 transition-colors hover:bg-gray-100"
          >
            <Locate className="h-5 w-5" />
            Locate Me
          </button>
          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-6 py-2 transition-colors hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="rounded-lg bg-orange-500 px-6 py-2 text-white transition-colors hover:bg-orange-600"
            >
              Confirm Location
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPopup;
