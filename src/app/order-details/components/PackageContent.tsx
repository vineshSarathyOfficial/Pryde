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
            ? "border-t border-gray-100 bg-white pt-3 pb-2"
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
          ? "h-[calc(100dvh-80px)] p-4"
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
      <div className="flex-1 overflow-x-hidden overflow-y-auto pt-4">
        {renderContentGrid()}
      </div>

      {/* FIXED BUTTON */}
      <div className="shrink-0">
        {renderNextButton()}
      </div>
    </div>
  );
}