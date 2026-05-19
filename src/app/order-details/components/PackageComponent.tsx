'use client';

import { useMobileCheck } from '../../hooks/useMobileCheck';
import Envelope from '../../assests/package-type/envelope.png';
import Box from '../../assests/package-type/box.png';
// import Baggage from '../../assests/package-type/baggage.svg';
// import Backpack from '../../assests/package-type/backpack.svg';
import PaperBag from '../../assests/package-type/paperBag.png'
import Others from '../../assests/package-type/others.png';
import Restricted from '../../assests/package-type/restricted.png';
import { PackageImageComponent } from '../../components/PackageImageComponent';
import { showNotification } from '@/app/components/NotificationAlert';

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
  const isMobile =
    useMobileCheck();

  const packageType: PackageItem[] =
    [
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
  const renderPackageGrid =
    () => (
      <div
        className={`${
          isMobile
            ? "grid grid-cols-3 gap-2"
            : "flex flex-wrap gap-4"
        }`}
      >
        {packageType.map(
          (item) => (
            <PackageImageComponent
              key={item.alt}
              src={item.src}
              alt={item.alt}
              text={item.text}
              selectedPackage={
                selectedPackage
              }
              onClick={() =>
                setSelectedPackage(
                  item
                )
              }
            />
          )
        )}
      </div>
    );

  // NEXT BUTTON
  const renderNextButton =
    () => (
      <div
        className={`${
          isMobile
            ? "sticky bottom-0 bg-white pt-3 pb-2"
            : "flex justify-end mt-auto pt-8"
        }`}
      >
        <button
          onClick={() => {
            if (
              !Boolean(
                selectedPackage.alt
              )
            ) {
              showNotification(
                {
                  message:
                    "Please select a package type",
                  type: "error",
                }
              );

              return;
            }

            onNext();
          }}
          className={`${
            isMobile
              ? "w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white shadow-lg transition active:scale-[0.98]"
              : `pryde-next-btn rounded-lg bg-black px-6 py-2 text-white hover:bg-gray-800 ${
                  selectedPackage
                    ? ""
                    : "hidden"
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
          ? "min-h-[calc(100dvh-80px)] p-4"
          : "h-full"
      } flex flex-col overflow-hidden`}
    >
      {/* CONTENT */}
      <div className="flex-1 overflow-x-hidden overflow-y-auto pb-24">
        {/* TITLE */}
        <h2
          className={`${
            isMobile
              ? "text-2xl"
              : "text-xl"
          } mb-4 font-bold`}
        >
          Select Packaging Type
        </h2>

        {/* GRID */}
        {renderPackageGrid()}
      </div>

      {/* BUTTON */}
      {renderNextButton()}
    </div>
  );
}
