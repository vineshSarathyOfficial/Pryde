import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ProfileState {
  id: string | null;
  created_at: string | null;
  phone: string | null;
  full_name: string | null;
  avatar_url: string | null;
  role: string | null;
  mobile: number | null;
  authenticated: boolean;
  setProfile: (profile: Partial<ProfileState>) => void;
  resetProfile: () => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      id: null,
      created_at: null,
      phone: null,
      full_name: null,
      avatar_url: null,
      role: null,
      mobile: null,
      authenticated: false,
      setProfile: (profile) => set((state) => ({ ...state, ...profile })),
      resetProfile: () =>
        set({
          id: null,
          created_at: null,
          full_name: null,
          avatar_url: null,
          role: null,
          mobile: null,
          authenticated: false,
        }),
    }),
    {
      name: "profile-storage", // unique name for localStorage
    },
  ),
);
