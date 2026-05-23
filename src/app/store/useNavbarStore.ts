import { create } from "zustand";
import { persist } from "zustand/middleware";

type NavbarState = {
  handleBack: (() => void) | null;
  setHandleBack: (fn: (() => void) | null) => void;
  reset: () => void;
};

export const useNavbarStore = create<NavbarState>()(
  persist(
    (set) => ({
      handleBack: null,
      setHandleBack: (fn) => set({ handleBack: fn }),
      reset: () => set({ handleBack: null }),
    }),
    {
      name: "navbar-storage", // unique name
    },
  ),
);
