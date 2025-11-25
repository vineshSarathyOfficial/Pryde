
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface StepState {
  step: any;
  setStep: (step: any) => void;
  setDirection: (direction: any) => void;
  direction: any;
}

export const useStepStore = create<StepState>()(
  persist(
    (set) => ({
      step: 0,
      direction: 1,
      setStep: (step) => set({ step }),
      setDirection: (direction) => set({ direction }),
    }),
    {
      name: 'order-details-step-storage'
    }
  )
);
