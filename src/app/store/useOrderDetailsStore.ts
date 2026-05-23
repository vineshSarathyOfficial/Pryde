import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Dimension {
  value: number;
  unit: "cm" | "in";
}

interface PackageDimension {
  length?: number;
  width?: number;
  height?: number;
  weight: number;
  feet?: number;
  inch?: number;
}

interface PickupSchedule {
  date: string;
  time: string;
}

// Define the type for package details
interface PackageDetails {
  src: string;
  alt: string;
  text: string;
}

interface OrderDetailsState {
  packageType: PackageDetails;
  packageContent: PackageDetails[];
  otherPackageContent: string;
  packageDimensionLWH: PackageDimension;
  packageValue: number;
  // paymentOption: string; // Removed from here, will be managed by paymentMethod
  pickupSchedule: PickupSchedule;
  packageDimensionFT: PackageDimension;
  measurementUnit: "cm" | "in";
  setPackageType: (type: PackageDetails) => void; // Changed to accept PackageDetails
  setPackageContent: (content: PackageDetails[]) => void;
  setOtherPackageContent: (content: string) => void;
  setPackageDimensionLWH: (dimension: PackageDimension) => void;
  setPackageDimensionFT: (dimension: PackageDimension) => void;
  setPackageValue: (value: number) => void;
  // setPaymentOption: (option: string) => void; // Removed, replaced by setPaymentMethod
  setPickupSchedule: (schedule: PickupSchedule) => void;
  setMeasurementUnit: (unit: string) => void;
  selectedPackageWeightOption: string;
  setSelectedPackageWeightOption: (option: string) => void;
  selectedDeliveryOption: "Immediate" | "Standard";
  setSelectedDeliveryOption: (option: "Immediate" | "Standard") => void;
  selectedOption: DeliveryOption;
  setSelectedOption: (option: DeliveryOption) => void;
  deliveryOptions: DeliveryOption[];
  setDeliveryOptions: (options: DeliveryOption[]) => void;
  needCover: boolean;
  setNeedCover: (needCover: boolean) => void;

  // New state for payment method
  paymentMethod: "online" | "cash";
  cashPaymentType: "" | "COD" | "COP";
  setPaymentMethod: (method: "online" | "cash") => void;
  setCashPaymentType: (type: "" | "COD" | "COP") => void;
  otpNeeded: Record<string, boolean>;
  setOtpNeeded: (otpNeeded: Record<string, boolean>) => void;
  promoPrice: number;
  setPromoPrice: (price: number) => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  isSecured: boolean;
  setIsSecured: (secured: boolean) => void;
  coverOptions: { label: string; subLabel: string; selected: boolean }[];
  setCoverOptions: (
    options: { label: string; subLabel: string; selected: boolean }[],
  ) => void;

  resetOrderDetails: () => void;
}

export interface DeliveryOption {
  id: string;
  icon: string;
  title: string;
  description: string;
  price: any;
  pickup: string;
}

import ExpressTruck from "@/app/assests/expressTruck.png";

const deliveryOptions: DeliveryOption[] = [
  {
    id: "Express",
    icon: ExpressTruck.src,
    title: "Express Delivery",
    description:
      new Date().getHours() >= 15
        ? "Delivery within today 6pm to 10pm"
        : "Delivery by tomorrow 12pm to 3pm",
    price: 280,
    pickup: "Pickup in 15 Min",
  },
];

const initialPackageDimensionLWH: PackageDimension = {
  length: 0,
  width: 0,
  height: 0,
  weight: 0,
};
const initialPackageDimensionFT: PackageDimension = {
  feet: 0,
  inch: 0,
  weight: 0,
};

const initialPickupSchedule: PickupSchedule = {
  date: "",
  time: "",
};

// Define initial values for new payment states
const initialPaymentMethod: "online" | "cash" | "" = "online";
const initialCashPaymentType: "" | "COD" | "COP" = "";
const initialSelectedDeliveryOption: "Immediate" | "Standard" = "Standard"; // Add initial value for selectedDeliveryOption

// Define initial package type as an empty object matching PackageDetails
const initialPackageType: PackageDetails = { src: "", alt: "", text: "" };

const initialCoverOptions = [
  {
    label: "Office Envelope",
    subLabel: `W 28 x H 12.5 cm`,
    selected: true,
  },
  {
    label: "A4 Envelop",
    subLabel: `W 21 x H 31 cm`,
    selected: false,
  },
  {
    label: "Paper Bag",
    subLabel: `W 35 x H 40 cm`,
    selected: false,
  },
];

export const useOrderDetailsStore = create<OrderDetailsState>()(
  persist(
    (set) => ({
      packageType: initialPackageType, // Set initial value to empty object
      packageContent: [],
      otherPackageContent: "",
      packageDimensionLWH: initialPackageDimensionLWH,
      packageValue: 0,
      // paymentOption: '', // Removed from here
      pickupSchedule: initialPickupSchedule,
      packageDimensionFT: initialPackageDimensionFT,
      measurementUnit: "cm",
      setPackageType: (type) => set({ packageType: type }), // Accepts PackageDetails
      setPackageContent: (content) => set({ packageContent: content }),
      setOtherPackageContent: (content) =>
        set({ otherPackageContent: content }),
      setPackageDimensionLWH: (dimension) =>
        set({ packageDimensionLWH: dimension }),
      setPackageDimensionFT: (dimension) =>
        set({ packageDimensionFT: dimension }),
      setPackageValue: (value) => set({ packageValue: value }),
      // setPaymentOption: (option) => set({ paymentOption: option }), // Removed
      setPickupSchedule: (schedule) => set({ pickupSchedule: schedule }),
      selectedPackageWeightOption: "",
      setSelectedPackageWeightOption: (option) =>
        set({ selectedPackageWeightOption: option }),
      selectedDeliveryOption: initialSelectedDeliveryOption, // Set initial value
      setSelectedDeliveryOption: (option) =>
        set({ selectedDeliveryOption: option }),
      selectedOption: deliveryOptions[0], // Initialize with the first option
      setSelectedOption: (option) => set({ selectedOption: option }),
      deliveryOptions: deliveryOptions,
      setDeliveryOptions: (options) => set({ deliveryOptions: options }),
      setMeasurementUnit: (unit: string) => {
        if (unit === "cm" || unit === "in") {
          set({ measurementUnit: unit });
        }
      },

      // New payment method states and actions
      paymentMethod: initialPaymentMethod,
      cashPaymentType: initialCashPaymentType,
      setPaymentMethod: (method) => set({ paymentMethod: method }),
      setCashPaymentType: (type) => set({ cashPaymentType: type }),
      needCover: false,
      setNeedCover: (needCover) => set({ needCover }),
      otpNeeded: { pickup: false, delivery: false },
      setOtpNeeded: (otpNeeded) => set({ otpNeeded }),
      promoPrice: 0,
      setPromoPrice: (price) => set({ promoPrice: price }),
      promoCode: "",
      setPromoCode: (code) => set({ promoCode: code }),
      isSecured: false,
      setIsSecured: (secured) => set({ isSecured: secured }),
      coverOptions: initialCoverOptions,
      setCoverOptions: (options) => set({ coverOptions: options }),
      resetOrderDetails: () =>
        set({
          packageType: initialPackageType, // Reset to empty object
          packageContent: [],
          otherPackageContent: "",
          packageDimensionLWH: initialPackageDimensionLWH,
          packageValue: 0,
          // paymentOption: '', // Removed from here
          pickupSchedule: initialPickupSchedule,
          selectedPackageWeightOption: "",
          selectedDeliveryOption: initialSelectedDeliveryOption, // Reset to initial value
          packageDimensionFT: initialPackageDimensionFT,
          selectedOption: deliveryOptions[0], // Reset to initial option
          deliveryOptions: deliveryOptions,
          // Reset new payment states
          paymentMethod: initialPaymentMethod,
          cashPaymentType: initialCashPaymentType,
          needCover: false,
          otpNeeded: { pickup: false, delivery: false },
          setOtpNeeded: (otpNeeded) => set({ otpNeeded }),
          promoPrice: 0,
          setPromoPrice: (price) => set({ promoPrice: price }),
          promoCode: "",
          setPromoCode: (code) => set({ promoCode: code }),
          isSecured: false,
          coverOptions: initialCoverOptions,
        }),
    }),
    {
      name: "order-details-storage", // unique name
    },
  ),
);
