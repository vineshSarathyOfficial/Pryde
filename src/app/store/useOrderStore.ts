import { create } from "zustand";
import { persist } from "zustand/middleware";

interface OrderData {
  pickupLocation: string;
  deliveryLocation: string;
  packageType: string;
  packageContent: string;
  packageValue: number;
  packageDimension: {
    length: number;
    width: number;
    height: number;
    unit: string;
  };
  schedulePickup: string;
  paymentOption: string;
  senderName: string;
  senderPhone: string;
  senderEmail: string;
  receiverName: string;
  receiverPhone: string;
  receiverEmail: string;
  paymentDetails?: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
    status: string;
  };
}

interface OrderState {
  order: Partial<OrderData>;
  setOrder: (order: Partial<OrderData>) => void;
  resetOrder: () => void;
}

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      order: {},
      setOrder: (newOrder) =>
        set((state) => ({ order: { ...state.order, ...newOrder } })),
      resetOrder: () => set({ order: {} }),
    }),
    {
      name: "order-storage", // unique name
    },
  ),
);
