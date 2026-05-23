"use client";

import React, { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { getGoogleMapsLoader } from "../services/googleMapsLoader";
import { MapLocationDetails } from "../store/useMapLocationStore";

interface Props {
  apiKey: string;
  placeholder: string;
  iconColor?: string;
  onChange: (location: Partial<MapLocationDetails>) => void;
  onPinClick: () => void;
  value: MapLocationDetails;
  isMobile?: boolean;
  allowedPincodes?: string[]; // New prop for allowed pincodes
}

export const GoogleMapAutoSuggestion: React.FC<Props> = ({
  apiKey,
  placeholder,
  iconColor = "text-gray-500",
  onChange,
  onPinClick,
  value,
  isMobile = false,
  allowedPincodes, // Destructure new prop
}) => {
  const [input, setInput] = useState(value?.label || "");
  const [suggestions, setSuggestions] = useState<
    google.maps.places.AutocompleteSuggestion[]
  >([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (value) {
      setInput(value.label);
      setShowSuggestions(false); // Hide suggestions if a value is already set
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    if (!apiKey) return;
    const loader = getGoogleMapsLoader(apiKey);
    loader.load();
  }, [apiKey]);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (input) {
        const request = {
          input,
          locationBias: {
            radius: 50000,
            center: { lat: 28.6139, lng: 77.209 }, // default to Delhi
          },
        };
        try {
          const { suggestions: newSuggestions } =
            await google.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions(
              request,
            );
          setSuggestions(newSuggestions);
        } catch (error) {
          console.error("Error fetching autocomplete suggestions:", error);
          setSuggestions([]);
        }
      } else {
        setSuggestions([]);
      }
    };

    const delay = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(delay);
  }, [input]);

  const handleSelect = async (
    suggestion: google.maps.places.AutocompleteSuggestion,
  ) => {
    const placePrediction = suggestion.placePrediction;
    if (!placePrediction || !placePrediction.placeId) return;

    const desc = placePrediction.text.text;
    setInput(desc);
    setSuggestions([]);
    setShowSuggestions(false); // Hide suggestions after selection

    try {
      const service = new google.maps.places.PlacesService(
        document.createElement("div"),
      );
      service.getDetails(
        {
          placeId: placePrediction.placeId,
          fields: [
            "geometry",
            "formatted_address",
            "url",
            "address_components",
          ], // Request address_components
        },
        (place, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && place) {
            const latitude = place.geometry?.location?.lat();
            const longitude = place.geometry?.location?.lng();
            const address = place.formatted_address;
            const locationLink = place.url;

            // Extract postal code
            const postalCode = place.address_components?.find((component) =>
              component.types.includes("postal_code"),
            )?.long_name;

            // Pincode restriction logic
            if (allowedPincodes && allowedPincodes.length > 0) {
              if (!postalCode || !allowedPincodes.includes(postalCode)) {
                console.warn(
                  `Selected pincode ${postalCode || "N/A"} is not in the allowed list.`,
                );
                // Do not call onChange if pincode is not allowed
                return;
              }
            }

            if (
              latitude !== undefined &&
              longitude !== undefined &&
              address &&
              locationLink
            ) {
              onChange({
                label: desc,
                address: address,
                latitude: latitude,
                longitude: longitude,
                locationLink: locationLink,
                value: desc,
                pincode: postalCode, // Add pincode to the location details
              });
              onPinClick(); // Call onPinClick after updating location details
            } else {
              console.error("Missing place details:", {
                latitude,
                longitude,
                address,
                locationLink,
              });
              onChange({
                label: desc,
                value: desc,
                address: "",
                latitude: 0,
                longitude: 0,
                locationLink: "",
                pincode: postalCode || "",
              }); // Fallback
            }
          } else {
            console.error("PlacesService failed due to: " + status);
            onChange({
              label: desc,
              value: desc,
              address: "",
              latitude: 0,
              longitude: 0,
              locationLink: "",
              pincode: "",
            }); // Fallback
          }
        },
      );
    } catch (error) {
      console.error("Error fetching place details:", error);
      onChange({
        label: desc,
        value: desc,
        address: "",
        latitude: 0,
        longitude: 0,
        locationLink: "",
      }); // Fallback
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    setShowSuggestions(true); // Show suggestions when input changes
  };

  return (
    <div className="relative w-full" ref={containerRef}>
      {/* INPUT */}
      <div
        className={`
        flex
        items-center

        rounded-[22px]

        transition-all
        duration-200
        shadow-sm

        ${
          showSuggestions
            ? `
              bg-white
            `
            : `
              bg-white
            `
        }

        ${isMobile ? "h-[62px]" : "h-[64px]"}
      `}
      >
        {/* ICON */}
        <div className="pl-4">
          <div
            className={`
            flex
            h-9
            w-9
            items-center
            justify-center

            rounded-full

            ${iconColor?.includes("green") ? "bg-green-100" : "bg-red-100"}
          `}
          >
            <MapPin className={`h-4 w-4 ${iconColor}`} />
          </div>
        </div>

        {/* INPUT */}
        <input
          type="text"
          placeholder={placeholder}
          value={input}
          onChange={handleInputChange}
          onFocus={() => setShowSuggestions(true)}
          className="
          h-full
          w-full

          bg-transparent

          px-3
          pr-2

          text-[16px]
          font-medium
          text-black

          outline-none

            placeholder:font-semibold
              placeholder:text-gray-500
              placeholder:text-[14px]
        "
        />

        {/* CLEAR */}
        {input && (
          <button
            onClick={() => {
              setInput("");
              setSuggestions([]);
            }}
            className="
            mr-4

            text-sm
            font-semibold

            text-gray-400

            transition-all

            active:scale-95
          "
          >
            Clear
          </button>
        )}
      </div>

      {/* SUGGESTIONS */}
      {showSuggestions && suggestions.length > 0 && (
        <div
          className="
        absolute
        left-0
        right-0
        top-[calc(100%+10px)]

        z-50

        overflow-hidden

        rounded-[28px]

        bg-white

        shadow-2xl
      "
        >
          {/* SUGGESTION LIST */}
          <div className="max-h-[260px] overflow-y-auto py-2">
            {/* MAP OPTION */}
            <button
              onClick={onPinClick}
              className="
            flex
            w-full
            items-center

            gap-3

            border-b
            border-gray-100

            px-4
            py-4

            text-left

            transition-all

            active:bg-gray-100
          "
            >
              {/* ICON */}
              <div
                className="
              flex
              h-10
              w-10
              shrink-0
              items-center
              justify-center

              rounded-full

              bg-black

              text-white
            "
              >
                <MapPin className="h-4 w-4" />
              </div>

              {/* TEXT */}
              <div>
                <p className="text-sm font-semibold text-black">
                  Choose on Map
                </p>

                <p className="mt-0.5 text-xs text-gray-400">
                  Pin exact pickup/drop location
                </p>
              </div>
            </button>

            {/* ADDRESS LIST */}
            {suggestions
              .filter((s) => s.placePrediction)
              .map((s, i) => (
                <button
                  key={i}
                  onClick={() => handleSelect(s)}
                  className="
                flex
                w-full
                items-start

                gap-3

                px-4
                py-3

                text-left

                transition-all

                active:bg-gray-100
              "
                >
                  {/* SMALL ICON */}
                  <div
                    className="
                  mt-1

                  flex
                  h-8
                  w-8
                  shrink-0
                  items-center
                  justify-center

                  rounded-full

                  bg-[#F3F4F6]
                "
                  >
                    <MapPin className="h-4 w-4 text-gray-500" />
                  </div>

                  {/* ADDRESS */}
                  <div className="min-w-0 flex-1">
                    <p
                      className="
                    line-clamp-2

                    text-[14px]
                    font-medium
                    leading-5
                    text-black
                  "
                    >
                      {s.placePrediction!.text.text}
                    </p>
                  </div>
                </button>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};
