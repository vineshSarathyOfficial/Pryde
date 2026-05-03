'use client';

import { create } from 'zustand';

interface ApiLoaderState {
  pendingRequests: number;
  isVisible: boolean;
  startRequest: () => void;
  finishRequest: () => void;
  forceHide: () => void;
}

export const useApiLoaderStore = create<ApiLoaderState>((set, get) => ({
  pendingRequests: 0,
  isVisible: false,
  startRequest: () => {
    const nextPending = get().pendingRequests + 1;
    set({
      pendingRequests: nextPending,
      isVisible: true,
    });
  },
  finishRequest: () => {
    const nextPending = Math.max(0, get().pendingRequests - 1);
    set({
      pendingRequests: nextPending,
      isVisible: nextPending > 0,
    });
  },
  forceHide: () => {
    set({
      pendingRequests: 0,
      isVisible: false,
    });
  },
}));
