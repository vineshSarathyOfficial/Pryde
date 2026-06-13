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
  <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm">
    <div className="flex h-full items-center justify-center p-6">
      <div
        className="
          flex
          h-[85vh]
          w-full
          max-w-6xl
          overflow-hidden
          rounded-[32px]
          bg-white
          shadow-[0_25px_80px_rgba(0,0,0,0.25)]
        "
      >
        {/* MAP */}
        <div className="relative flex-1">
          <div
            ref={mapRef}
            className="h-full w-full"
          />

          {/* CLOSE */}
          <button
            onClick={onClose}
            className="
              absolute
              top-5
              right-5
              z-10

              flex
              h-12
              w-12
              items-center
              justify-center

              rounded-2xl

              bg-white

              shadow-lg

              transition

              hover:scale-105
            "
          >
            <X className="h-5 w-5" />
          </button>

          {/* LOCATE */}
          <button
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                  (position) => {
                    const {
                      latitude,
                      longitude,
                    } = position.coords;

                    const newLatLng =
                      new google.maps.LatLng(
                        latitude,
                        longitude
                      );

                    if (map) {
                      map.setCenter(
                        newLatLng
                      );
                      map.setZoom(16);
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
              absolute
              right-5
              bottom-5

              z-10

              flex
              h-14
              w-14
              items-center
              justify-center

              rounded-2xl

              bg-black

              text-white

              shadow-xl

              transition

              hover:scale-105
            "
          >
            <Locate className="h-5 w-5" />
          </button>
        </div>

        {/* SIDEBAR */}
        <div
          className="
            flex
            w-[380px]
            flex-col

            border-l

            bg-[#FAFAFA]
          "
        >
          {/* HEADER */}
          <div className="border-b p-6">
            <p className="text-xs font-semibold tracking-[2px] text-gray-400 uppercase">
              Location Picker
            </p>

            <h2 className="mt-2 text-2xl font-bold text-black">
              Select Location
            </h2>
          </div>

          {/* ADDRESS */}
          <div className="flex-1 p-6">
            <div
              className="
                rounded-3xl
                border

                bg-white

                p-5
              "
            >
              <p className="text-black-400 mb-2 text-xs font-semibold tracking-wide uppercase">
                Selected Address
              </p>

              <p className="text-sm leading-7 text-gray-700">
                {selectedAddress ||
                  "Move the marker to select a location"}
              </p>
            </div>

          </div>

          {/* FOOTER */}
          <div className="border-t p-6">
            <div className="flex gap-3">
              <button
                onClick={onClose}
                className="
                  flex-1

                  rounded-2xl

                  border

                  py-4

                  font-semibold

                  transition

                  hover:bg-gray-100
                "
              >
                Cancel
              </button>

              <button
                onClick={handleConfirm}
                className="
                  flex-1

                  rounded-2xl

                  bg-black

                  py-4

                  font-semibold
                  text-white

                  shadow-lg

                  transition

                  hover:opacity-90
                "
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
};

export default MapPopup;
