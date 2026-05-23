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
import { Check, Laptop, Smartphone, Tablet, Watch, X } from "lucide-react";

interface PackageContentItem {
  src: string;
  alt: string;
  text: string;
}

interface Props {
  onNext: () => void;

  selectedContent: PackageContentItem;

  setSelectedContent: (
    content: PackageContentItem
  ) => void;
}

export default function PackageContentComponent({
  onNext,
  selectedContent,
  setSelectedContent,
}: Props) {
  const isMobile =
    useMobileCheck();
  const [premiumOption, setPremiumOption] = useState(false);
  const [selectedPremiumOption, setSelectedPremiumOption] = useState<string | null>(null);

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
      description: "Smart / Analog",
      Icon: Watch,
    },
  ];

  const packageContent: PackageContentItem[] =
    [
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

  // GRID
  const renderContentGrid =
    () => (
      <div
        className={`${isMobile
            ? "grid grid-cols-3 gap-2"
            : "flex flex-wrap gap-4"
          }`}
      >
        {packageContent.map(
          (item) => (
            <PackageImageComponent
              key={item.alt}
              src={item.src}
              alt={item.alt}
              text={item.text}
              selectedPackage={
                selectedContent
              }
              onClick={() =>
                setSelectedContent(
                  item
                )
              }
              infoIcon={
                item.alt ===
                "Premium"
              }
            />
          )
        )}
      </div>
    );

  // BUTTON
  const renderNextButton =
    () => (
      <div
        className={`${isMobile
            ? "border-t border-gray-100 bg-[#F6F7F9] pt-3 pb-2"
            : "flex justify-end mt-auto pt-8"
          }`}
      >
        <button
          onClick={() => {
            if (
              !Boolean(
                selectedContent.alt
              )
            ) {
              showNotification(
                {
                  message:
                    "Please select a package content",
                  type: "error",
                }
              );

              return;
            }

            if (selectedContent.alt === "Premium") {
              setPremiumOption(true);
              return;
            }

            onNext();
          }}
          className={`${isMobile
              ? `
                w-full
                rounded-2xl
                py-4
                text-lg
                font-semibold
                text-white
                shadow-lg
                transition
                active:scale-[0.98]

                ${selectedContent.alt ===
                "Premium"
                ? "bg-[#F8A023]"
                : "bg-black"
              }
              `
              : `
                pryde-next-btn
                rounded-lg
                bg-black
                px-6
                py-2
                text-white
                hover:bg-gray-800
                ${selectedContent
                ? ""
                : "hidden"
              }
              `
            }`}
        >
          Next
        </button>
      </div>
    );

  return (
    <div
      className={`${isMobile
          ? "h-[calc(100dvh-80px)] p-4 bg-[#F6F7F9]"
          : "h-full"
        } flex flex-col overflow-hidden`}
    >
      {/* TITLE */}
      <h2
        className={`${isMobile
            ? "mb-5 text-2xl"
            : "mb-6 text-xl"
          } font-bold shrink-0`}
      >
        Select Package
        Content
      </h2>

      {/* ONLY THIS SCROLLS */}
      <div className="flex-1 overflow-x-hidden mb-4 overflow-y-auto pt-4 rounded-[24px] bg-white p-3 shadow-sm">
        {renderContentGrid()}
      </div>

{premiumOption && (
  <div
    className="
      fixed
      inset-0
      z-50

      flex
      items-end

      bg-black/40

      backdrop-blur-[2px]
    "
    onClick={() => {
      setPremiumOption(false);
      setSelectedPremiumOption(null);
    }}
  >
    <div
      className="
        fixed
        bottom-0
        left-0
        right-0
        z-[60]

        flex
        max-h-[82dvh]
        flex-col

        overflow-hidden

        rounded-t-[32px]

        bg-[#FAFAFA]

        shadow-2xl
      "
      onClick={(e) =>
        e.stopPropagation()
      }
    >
      {/* HANDLE */}
      <div className="flex justify-center pb-2 pt-3">
        <div className="h-1.5 w-14 rounded-full bg-gray-300" />
      </div>

      {/* HEADER */}
      <div className="px-5 pb-4 pt-2">

        <div className="flex items-start justify-between gap-4">

          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[1.5px] text-gray-400">
              Premium Delivery
            </p>

            <h2 className="mt-1 text-[28px] font-bold leading-8 text-black">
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
            className="
              flex
              h-10
              w-10
              items-center
              justify-center

              rounded-full

              bg-white

              shadow-sm

              transition

              active:scale-95
            "
          >
            <X
              size={18}
              className="text-black"
            />
          </button>
        </div>
      </div>

      {/* OPTIONS */}
      <div className="flex-1 overflow-y-auto px-5 pb-4">

        <div className="grid grid-cols-2 gap-3">

          {premiumOptions.map(
            (option) => {

              const isSelected =
                selectedPremiumOption ===
                option.value;

              const Icon =
                option.Icon;

              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={
                    isSelected
                  }
                  onClick={() =>
                    setSelectedPremiumOption(
                      option.value
                    )
                  }
                  className={`
                    relative

                    overflow-hidden

                    rounded-[24px]

                    border

                    p-4

                    text-left

                    transition-all
                    duration-200

                    ${
                      isSelected
                        ? `
                          border-[#B7D4FF]
                          bg-[#EEF4FF]
                        `
                        : `
                          border-transparent
                          bg-white
                        `
                    }
                  `}
                >
                  {/* ICON */}
                  <div
                    className={`
                      flex
                      h-11
                      w-11
                      items-center
                      justify-center

                      rounded-2xl

                      ${
                        isSelected
                          ? `
                            bg-white
                          `
                          : `
                            bg-[#F5F5F5]
                          `
                      }
                    `}
                  >
                    <Icon
                      size={20}
                      className="text-black"
                    />
                  </div>

                  {/* CONTENT */}
                  <div className="mt-4">

                    <div className="text-[14px] font-bold text-black">
                      {option.label}
                    </div>

                    <div
                      className={`
                        mt-1

                        text-[12px]
                        leading-5

                        ${
                          isSelected
                            ? `
                              text-[#4B6B9A]
                            `
                            : `
                              text-gray-500
                            `
                        }
                      `}
                    >
                      {
                        option.description
                      }
                    </div>
                  </div>

                  {/* ACTIVE BADGE */}
                  {isSelected && (
                    <div
                      className="
                        absolute
                        right-3
                        top-3

                        rounded-full

                        bg-[#DCEBFF]

                        px-2
                        py-1

                        text-[10px]
                        font-semibold

                        text-[#3563A9]
                      "
                    >
                      Selected
                    </div>
                  )}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#FAFAFA] px-5 pb-5 pt-2">

        <button
          type="button"
          onClick={() => {
            if (
              !selectedPremiumOption
            ) {
              showNotification({
                message:
                  "Please select a premium option",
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
          className={`
                w-full
                rounded-2xl
                py-4
                text-lg
                font-semibold
                text-white
                shadow-lg
                transition
                active:scale-[0.98]
                 bg-[#F8A023]
                  shadow-lg
          `}
        >
          Next
        </button>
      </div>
    </div>
  </div>
)}
      {/* FIXED BUTTON */}
      <div className="shrink-0">
        {renderNextButton()}
      </div>
    </div>
  );
}
