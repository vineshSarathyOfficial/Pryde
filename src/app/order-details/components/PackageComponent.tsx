"use client";

import { useMobileCheck } from "../../hooks/useMobileCheck";
import Envelope from "../../assests/package-type/envelope.png";
import Box from "../../assests/package-type/box.png";
// import Baggage from '../../assests/package-type/baggage.svg';
// import Backpack from '../../assests/package-type/backpack.svg';
import PaperBag from "../../assests/package-type/paperBag.png";
// import Others from "../../assests/package-type/others.png";
// import Restricted from "../../assests/package-type/restricted.png";
import Others from "../../assests/gpt/open_box.png";
import Restricted from "../../assests/gpt/damaged_box.png";

import { PackageImageComponent } from "../../components/PackageImageComponent";

import { showNotification } from "@/app/components/NotificationAlert";

interface PackageItem {
  src: any;
  alt: string;
  text: string;
}

interface Props {
  onNext: () => void;

  selectedPackage: PackageItem;

  setSelectedPackage: (pkg: PackageItem) => void;
}

export default function PackageComponent({
  onNext,
  selectedPackage,
  setSelectedPackage,
}: Props) {
  const isMobile = useMobileCheck();

  const packageType: PackageItem[] = [
    {
      src: Envelope,
      alt: "Envelope",
      text: "Envelope / Pouch",
    },

    {
      src: Box,
      alt: "Box",
      text: "Box / Carton",
    },

    {
      src: PaperBag,
      alt: "Baggage",
      text: "Paper Bag / Shopping Bag",
    },

    // {
    //   src: Backpack,
    //   alt: 'Backpack',
    //   text: 'Backpack / Hand Bag'
    // },

    {
      src: Others,
      alt: "Others",
      text: "Others",
    },

    {
      src: Restricted,
      alt: "Restricted",
      text: "Restricted Items",
    },
  ];

  // PACKAGE GRID
  const renderPackageGrid = () => (
    <div
      className={`${
        isMobile
          ? "grid grid-cols-3 gap-2 rounded-[24px] bg-white p-3 shadow-sm"
          : "grid max-w-5xl grid-cols-4 gap-2 p-4"
      }`}
    >
      {packageType.map((item) => (
        <PackageImageComponent
          key={item.alt}
          src={item.src}
          alt={item.alt}
          text={item.text}
          selectedPackage={selectedPackage}
          onClick={() => setSelectedPackage(item)}
          width="100"
        />
      ))}
    </div>
  );

  // NEXT BUTTON
  const renderNextButton = () => (
    <div
      className={`${
        isMobile ? "sticky bottom-0 pt-3 pb-2" : "mt-auto flex justify-end pt-8"
      }`}
    >
      <button
        onClick={() => {
          if (!Boolean(selectedPackage.alt)) {
            showNotification({
              message: "Please select a package type",

              type: "error",
            });

            return;
          }

          onNext();
        }}
        className={`${
          isMobile
            ? "w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white shadow-lg transition active:scale-[0.98]"
            : `pryde-next-btn rounded-xl bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 active:scale-[0.98] ${
                selectedPackage ? "" : "hidden"
              }`
        }`}
      >
        Next
      </button>
    </div>
  );

  return (
    <div
      className={`${
        isMobile
          ? "min-h-[calc(100dvh-80px)] bg-[#F6F7F9] p-4"
          : "h-full px-6 py-5"
      } flex flex-col overflow-hidden`}
    >
      {/* CONTENT */}
      <div
        className={`flex-1 overflow-x-hidden overflow-y-auto ${
          isMobile ? "pb-24" : "pb-6"
        }`}
      >
        {/* TITLE */}
        <div className={`${isMobile ? "mb-4" : "mb-8"}`}>
          <h1
            className={`${
              isMobile ? "text-2xl" : "text-3xl"
            } font-bold text-black`}
          >
            Select Packaging Type
          </h1>

          {!isMobile && (
            <p className="mt-2 text-sm text-gray-500">
              Choose the package category that best matches your item
            </p>
          )}
        </div>

        {/* GRID */}
        {renderPackageGrid()}
      </div>

      {/* BUTTON */}
      {renderNextButton()}
    </div>
  );
}
