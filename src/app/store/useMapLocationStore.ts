import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface MapLocationDetails {
  label: string;
  address: string;
  latitude: number;
  longitude: number;
  locationLink: string;
  value: string;
  pincode?: string; // Add pincode to the interface
}

interface MapLocationState {
  pickUpDetails: MapLocationDetails;
  dropDetails: MapLocationDetails;
  setPickUpDetails: (details: Partial<MapLocationDetails>) => void;
  setDropDetails: (details: Partial<MapLocationDetails>) => void;
  reset: () => void;
}

const InitialMapLocationDetails: MapLocationDetails = {
  label: "",
  address: "",
  latitude: 0,
  longitude: 0,
  locationLink: "",
  value: "",
  pincode: "", // Initialize pincode
};

export const useMapLocationStore = create<MapLocationState>()(
  persist(
    (set) => ({
      pickUpDetails: InitialMapLocationDetails,
      dropDetails: InitialMapLocationDetails,
      setPickUpDetails: (details) =>
        set((state) => ({
          pickUpDetails: { ...state.pickUpDetails, ...details },
        })),
      setDropDetails: (details) =>
        set((state) => ({ dropDetails: { ...state.dropDetails, ...details } })),
      reset: () =>
        set({
          pickUpDetails: InitialMapLocationDetails,
          dropDetails: InitialMapLocationDetails,
        }),
    }),
    {
      name: "map-location-storage", // unique name
    },
  ),
);
