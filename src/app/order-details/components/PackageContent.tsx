"use client";

import { PackageImageComponent } from "../../components/PackageImageComponent";

import Books from "../../assests/package-contnet/books.png";
import Clothes from "../../assests/package-contnet/clothes.png";
import Consumables from "../../assests/package-contnet/consumaables.png";
import Electronics from "../../assests/package-contnet/electronics.png";
import Premium from "../../assests/package-contnet/premium.png";
import HouseHolds from "../../assests/package-contnet/house-hold.png";
import Sports from "../../assests/package-contnet/sports.png";
import Others from "../../assests/package-type/others.svg";
import Gift from "../../assests/package-contnet/GiftsToys.png";
import Plastic from "../../assests/package-contnet/PlasticProducts.png";
import Medicines from "../../assests/package-contnet/Medicines.png";
import Electrical from "../../assests/package-contnet/ElectricalItems.png";
import Paints from "../../assests/package-contnet/PaintsNonHazardous.png";
import Hardwares from "../../assests/package-contnet/HardwaresMachines.png";
import FMCG from "../../assests/package-contnet/FMCGProducts.png";

import { useMobileCheck } from "../../hooks/useMobileCheck";

import { showNotification } from "@/app/components/NotificationAlert";
import { useState } from "react";
import { Laptop, Smartphone, Tablet, Watch, X } from "lucide-react";

interface PackageContentItem {
  src: string;
  alt: string;
  text: string;
}

interface Props {
  onNext: () => void;

  selectedContent: PackageContentItem;

  setSelectedContent: (content: PackageContentItem) => void;
}

export default function PackageContentComponent({
  onNext,
  selectedContent,
  setSelectedContent,
}: Props) {
  const isMobile = useMobileCheck();
  const [premiumOption, setPremiumOption] = useState(false);
  const [selectedPremiumOption, setSelectedPremiumOption] = useState<
    string | null
  >(null);

  const premiumOptions = [
    {
      value: "Laptop",
      label: "Laptop",
      description: "Laptop / MacBook",
      Icon: Laptop,
    },
    {
      value: "Tab",
      label: "Tab",
      description: "Tablet / iPad",
      Icon: Tablet,
    },
    {
      value: "Smart Phone",
      label: "Smart Phone",
      description: "Android / iPhone",
      Icon: Smartphone,
    },
    {
      value: "Watches",
      label: "Watches",
      description: "Watches / Earphones",
      Icon: Watch,
    },
  ];

  const packageContent: PackageContentItem[] = [
    {
      src: Books,
      alt: "Books",
      text: "Books & Documents",
    },

    {
      src: Premium,
      alt: "Premium",
      text: "Premium Package",
    },

    {
      src: Gift,
      alt: "gift",
      text: "Gifts & Toys",
    },

    {
      src: Clothes,
      alt: "Clothes",
      text: "Clothes & Personal Items",
    },

    {
      src: HouseHolds,
      alt: "HouseHolds",
      text: "Household Items",
    },

    {
      src: Sports,
      alt: "Sports",
      text: "Sports Equipment",
    },

    {
      src: Consumables,
      alt: "Consumables",
      text: "Consumables",
    },

    {
      src: Electronics,
      alt: "Electronics",
      text: "Electronics",
    },

    {
      src: Electrical,
      alt: "Electrical",
      text: "Electrical Items",
    },

    {
      src: Paints,
      alt: "Paints",
      text: "Paints & Non Hazardous",
    },

    {
      src: Hardwares,
      alt: "Hardwares",
      text: "Hardwares & Machines",
    },

    {
      src: FMCG,
      alt: "FMCG",
      text: "FMCG Products",
    },

    {
      src: Medicines,
      alt: "Medicines",
      text: "Medicines",
    },

    {
      src: Plastic,
      alt: "Plastic",
      text: "Plastic Products",
    },

    {
      src: Others,
      alt: "Others",
      text: "Others",
    },
  ];

  // GRID — same PackageImageComponent for both mobile and desktop
  const renderContentGrid = () => (
    <div
      className={`${
        isMobile ? "grid grid-cols-3 gap-2" : "grid grid-cols-5 gap-2"
      }`}
    >
      {packageContent.map((item) => (
        <PackageImageComponent
          key={item.alt}
          src={item.src}
          alt={item.alt}
          text={item.text}
          selectedPackage={selectedContent}
          onClick={() => setSelectedContent(item)}
          infoIcon={item.alt === "Premium"}
        />
      ))}
    </div>
  );

  // BUTTON
  const renderNextButton = () => (
    <div
      className={`${
        isMobile
          ? "border-t border-gray-100 bg-[#F6F7F9] pt-3 pb-2"
          : "mt-auto flex justify-end pt-3"
      }`}
    >
      <button
        onClick={() => {
          if (!Boolean(selectedContent.alt)) {
            showNotification({
              message: "Please select a package content",
              type: "error",
            });

            return;
          }

          if (selectedContent.alt === "Premium") {
            setPremiumOption(true);
            return;
          }

          onNext();
        }}
        className={`${
          isMobile
            ? `w-full rounded-2xl py-4 text-lg font-semibold text-white shadow-lg transition active:scale-[0.98] ${
                selectedContent.alt === "Premium" ? "bg-[#F8A023]" : "bg-black"
              } `
            : `rounded-2xl px-10 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 active:scale-[0.98] ${
                selectedContent.alt === "Premium"
                  ? "bg-amber-500 hover:bg-amber-600 hover:shadow-lg"
                  : "bg-neutral-900 hover:bg-black hover:shadow-lg"
              } ${selectedContent.alt ? "" : "hidden"}`
        }`}
      >
        Next
      </button>
    </div>
  );

  return (
    <div
      className={`${
        isMobile ? "h-[calc(100dvh-80px)] bg-[#F6F7F9] p-4" : "h-full px-6 py-4"
      } flex flex-col overflow-hidden`}
    >
      {/* TITLE */}
      <div className={`${isMobile ? "mb-5" : "mb-3"} shrink-0`}>
        <h1
          className={`${
            isMobile ? "text-2xl" : "text-xl"
          } font-bold text-black`}
        >
          Select Package Content
        </h1>
      </div>

      {/* GRID */}
      <div
        className={`mb-3 flex-1 overflow-hidden ${
          isMobile
            ? "overflow-y-auto rounded-[24px] bg-white p-3 pt-4 shadow-sm"
            : "desktop-content-grid p-4"
        }`}
      >
        {renderContentGrid()}
      </div>

      {premiumOption && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/40 backdrop-blur-[2px] lg:items-center lg:justify-center"
          onClick={() => {
            setPremiumOption(false);
            setSelectedPremiumOption(null);
          }}
        >
          <div
            className="flex max-h-[82dvh] w-full flex-col overflow-hidden rounded-t-[32px] bg-[#FAFAFA] shadow-2xl lg:max-h-[85vh] lg:max-w-[720px] lg:rounded-[28px]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* HANDLE (mobile only) */}
            <div className="flex justify-center pt-3 pb-2 lg:hidden">
              <div className="h-1.5 w-14 rounded-full bg-gray-300" />
            </div>

            {/* HEADER */}
            <div className="px-5 pt-2 pb-4 lg:px-8 lg:pt-6 lg:pb-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold tracking-[1.5px] text-gray-400 uppercase">
                    Premium Delivery
                  </p>

                  <h2 className="mt-1 text-[28px] leading-8 font-bold text-black lg:text-[30px]">
                    Select Premium Item
                  </h2>

                  <p className="mt-2 text-[14px] leading-6 text-gray-500">
                    Choose what you are sending
                  </p>
                </div>

                {/* CLOSE */}
                <button
                  type="button"
                  aria-label="Close"
                  onClick={() => {
                    setPremiumOption(false);
                    setSelectedPremiumOption(null);
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm transition active:scale-95"
                >
                  <X size={18} className="text-black" />
                </button>
              </div>
            </div>

            {/* OPTIONS */}
            <div className="flex-1 overflow-y-auto px-5 pb-4 lg:px-8">
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                {premiumOptions.map((option) => {
                  const isSelected = selectedPremiumOption === option.value;
                  const Icon = option.Icon;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedPremiumOption(option.value)}
                      className={`relative overflow-hidden rounded-[24px] border p-4 text-left transition-all duration-200 ${
                        isSelected
                          ? "border-[#B7D4FF] bg-[#EEF4FF]"
                          : "border-transparent bg-white"
                      }`}
                    >
                      {/* ICON */}
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl ${
                          isSelected ? "bg-white" : "bg-[#F5F5F5]"
                        }`}
                      >
                        <Icon size={20} className="text-black" />
                      </div>

                      {/* CONTENT */}
                      <div className="mt-4">
                        <div className="text-[14px] font-bold text-black">
                          {option.label}
                        </div>

                        <div
                          className={`mt-1 text-[12px] leading-5 ${
                            isSelected ? "text-[#4B6B9A]" : "text-gray-500"
                          }`}
                        >
                          {option.description}
                        </div>
                      </div>

                      {/* ACTIVE BADGE */}
                      {isSelected && (
                        <div className="absolute top-3 right-3 rounded-full bg-[#DCEBFF] px-2 py-1 text-[10px] font-semibold text-[#3563A9]">
                          Selected
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTA */}
            <div className="bg-[#FAFAFA] px-5 pt-2 pb-5 lg:px-8 lg:pb-6">
              <button
                type="button"
                onClick={() => {
                  if (!selectedPremiumOption) {
                    showNotification({
                      message: "Please select a premium option",
                      type: "error",
                    });
                    return;
                  }

                  setSelectedContent({
                    ...selectedContent,
                    text: `Premium Package - ${selectedPremiumOption}`,
                  });

                  setPremiumOption(false);
                  onNext();
                }}
                className="w-full rounded-2xl bg-[#F8A023] py-4 text-lg font-semibold text-white shadow-lg transition active:scale-[0.98]"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
      {/* FIXED BUTTON */}
      <div className="shrink-0">{renderNextButton()}</div>
    </div>
  );
}
