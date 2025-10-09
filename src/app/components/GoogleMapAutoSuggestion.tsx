'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { getGoogleMapsLoader } from '../services/googleMapsLoader';
import { MapLocationDetails } from '../store/useMapLocationStore';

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
  iconColor = 'text-gray-500',
  onChange,
  onPinClick,
  value,
  isMobile = false,
  allowedPincodes, // Destructure new prop
}) => {
  const [input, setInput] = useState(value?.label || '');
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompleteSuggestion[]>([]);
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
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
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
            center: { lat: 28.6139, lng: 77.2090 }, // default to Delhi
          },
        };
        try {
          const { suggestions: newSuggestions } =
            await google.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions(request);
          setSuggestions(newSuggestions);
        } catch (error) {
          console.error('Error fetching autocomplete suggestions:', error);
          setSuggestions([]);
        }
      } else {
        setSuggestions([]);
      }
    };

    const delay = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(delay);
  }, [input]);

  const handleSelect = async (suggestion: google.maps.places.AutocompleteSuggestion) => {
    const placePrediction = suggestion.placePrediction;
    if (!placePrediction || !placePrediction.placeId) return;

    const desc = placePrediction.text.text;
    setInput(desc);
    setSuggestions([]);
    setShowSuggestions(false); // Hide suggestions after selection

    try {
      const service = new google.maps.places.PlacesService(document.createElement('div'));
      service.getDetails(
        {
          placeId: placePrediction.placeId,
          fields: ['geometry', 'formatted_address', 'url', 'address_components'], // Request address_components
        },
        (place, status) => {
          if (status === google.maps.places.PlacesServiceStatus.OK && place) {
            const latitude = place.geometry?.location?.lat();
            const longitude = place.geometry?.location?.lng();
            const address = place.formatted_address;
            const locationLink = place.url;

            // Extract postal code
            const postalCode = place.address_components?.find((component) =>
              component.types.includes('postal_code')
            )?.long_name;

            // Pincode restriction logic
            if (allowedPincodes && allowedPincodes.length > 0) {
              if (!postalCode || !allowedPincodes.includes(postalCode)) {
                console.warn(`Selected pincode ${postalCode || 'N/A'} is not in the allowed list.`);
                // Do not call onChange if pincode is not allowed
                return;
              }
            }

            if (latitude !== undefined && longitude !== undefined && address && locationLink) {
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
              console.error('Missing place details:', { latitude, longitude, address, locationLink });
              onChange({ label: desc, value: desc, address: '', latitude: 0, longitude: 0, locationLink: '', pincode: postalCode || '' }); // Fallback
            }
          } else {
            console.error('PlacesService failed due to: ' + status);
            onChange({ label: desc, value: desc, address: '', latitude: 0, longitude: 0, locationLink: '', pincode: '' }); // Fallback
          }
        }
      );
    } catch (error) {
      console.error('Error fetching place details:', error);
      onChange({ label: desc, value: desc, address: '', latitude: 0, longitude: 0, locationLink: '' }); // Fallback
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    setShowSuggestions(true); // Show suggestions when input changes
  };

  return (
    <div className="flex relative w-full" ref={containerRef}>
      <MapPin className={`absolute left-3 top-[18px] z-10 w-5 h-5 ${iconColor}`} />
      <input
        type="text"
        placeholder={placeholder}
        value={input}
        onChange={handleInputChange}
        onFocus={() => setShowSuggestions(true)} // Show suggestions on focus
        className={`h-[56px] pl-10 pr-4 py-3 w-full rounded-lg bg-[#F3F3F3] border-none focus:outline-none text-gray-900 placeholder-gray-500 ${isMobile ? '' : 'new-map-section'}`}
      />
      {suggestions.length > 0 && showSuggestions && (
        <ul className="absolute bg-white z-50 mt-1 w-full shadow border rounded-md max-h-60 overflow-y-auto top-full">
          {suggestions
            .filter((s) => s.placePrediction)
            .map((s, i) => (
              <li
                key={i}
                onClick={() => handleSelect(s)}
                className="px-4 py-2 hover:bg-black hover:text-white cursor-pointer"
              >
                {s.placePrediction!.text.text}
              </li>
            ))}
          <li
            onClick={onPinClick}
            className="px-4 py-2 text-sm text-gray-700 border-t hover:bg-orange-500 hover:text-white cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>Pin Location on Map</span>
            </div>
          </li>
        </ul>
      )}
    </div>
  );
};
