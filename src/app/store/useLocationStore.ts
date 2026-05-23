import { create } from "zustand";
import { persist } from "zustand/middleware";

interface LocationState {
  address: string;
  name: string;
  phone: string;
  doorNumber: string;
  instruction: string;
  otp?: string; // OTP might be optional for drop details
}

interface LocationStore {
  pickUpDetails: LocationState;
  dropDetails: LocationState;
  setPickUpDetails: (details: Partial<LocationState>) => void;
  setDropDetails: (details: Partial<LocationState>) => void;
  reset: () => void;
}

const InitialLocationState: LocationState = {
  address: "",
  name: "",
  phone: "",
  doorNumber: "",
  instruction: "",
  otp: "",
};

export const useLocationStore = create<LocationStore>()(
  persist(
    (set) => ({
      pickUpDetails: InitialLocationState,
      dropDetails: InitialLocationState,
      setPickUpDetails: (details) =>
        set((state) => ({
          pickUpDetails: { ...state.pickUpDetails, ...details },
        })),
      setDropDetails: (details) =>
        set((state) => ({ dropDetails: { ...state.dropDetails, ...details } })),
      reset: () =>
        set({
          pickUpDetails: InitialLocationState,
          dropDetails: InitialLocationState,
        }),
    }),
    {
      name: "location-storage", // unique name
    },
  ),
);
