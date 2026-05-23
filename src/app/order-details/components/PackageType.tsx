"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PackageImageComponent } from "../../components/PackageImageComponent";
import { useMobileCheck } from "../../hooks/useMobileCheck";
import { useOrderDetailsStore } from "../../store/useOrderDetailsStore";
import RestrictedItem from "./RestrictedItem";
import OtherPackageContent from "./OtherPackageContent";
import PackageDimesion from "../../assests/package-type/dimension.png";
import PackageDimesionNew from "../../assests/package-type/dimenstionNew.png";
import { showNotification } from "@/app/components/NotificationAlert";

interface PackageType {
  src: string;
  alt: string;
  text: string;
}

interface Props {
  onNext: () => void;
  selectedPackage: PackageType;
  setSelectedPackage: (pkg: PackageType) => void;
}

export const packageTypeContent = {
  XS: { heading: "XS", content: "0 - 0.5" },
  S: { heading: "S", content: "0.5 - 2" },
  L: { heading: "L", content: "0 - 3" },
  XL: { heading: "XL", content: "3 - 5" },
};

export default function PackageTypeComponent({
  onNext,
  selectedPackage,
  setSelectedPackage,
}: Props) {
  const isMobile = useMobileCheck();
  const {
    selectedPackageWeightOption,
    setSelectedPackageWeightOption,
    packageType,
  } = useOrderDetailsStore();
  const [optionAvailable, setOptionAvailable] = useState<string[]>(["XS", "S"]);
  // const otherPackage = packageType.alt === 'Others';
  // console.log(selectedPackageWeightOption,selectedPackage)
  useEffect(() => {
    const alt = selectedPackage?.alt;
    if (alt === "Envelope") {
      setOptionAvailable(["XS", "S"]);
    } else {
      setOptionAvailable(["L", "XL"]);
    }
  }, [selectedPackage]);

  const renderWeightOptions = () => (
    <div className="flex text-center flex-wrap gap-4 mb-8 rounded-[24px] bg-white p-3 shadow-sm">
      {optionAvailable.map((key) => {
        const { heading, content } =
          packageTypeContent[key as keyof typeof packageTypeContent];
        const isSelected = selectedPackageWeightOption === heading;

        return (
          <div key={key}>
            <button
              onClick={() => {
                const option =
                  packageTypeContent[key as keyof typeof packageTypeContent];
                setSelectedPackageWeightOption(option.heading);
              }}
              className={`flex justify-center pryde-option-btn  rounded ${isSelected ? "selected" : ""}`}
            >
              {/* <span className="headers">{heading}</span> */}
              <span className={`subheaders ${isSelected ? "selected" : ""}`}>
                {content}
              </span>
              <span className="headers">kg</span>
            </button>
          </div>
        );
      })}
    </div>
  );

  const renderNextButton = () => (
    <div
      className={`${
        isMobile
          ? "sticky bottom-0 pt-3 pb-2"
          : "flex justify-end mt-auto pt-8"
      }`}
    >
      <button
        onClick={() => {
          if (selectedPackageWeightOption) {
            onNext();
          } else {
            showNotification({
              message: "Please choose package weight",
              type: "error",
            });
          }
        }}
        // disabled={!selectedPackageWeightOption}
        className={`${
          isMobile
            ? "w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white shadow-lg transition active:scale-[0.98]"
            : `pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${selectedPackageWeightOption ? "" : "hidden"}`
        }`}
      >
        Next
      </button>
    </div>
  );
  if (packageType.alt === "Restricted") {
    return <RestrictedItem />;
  }
  // if(otherPackage) {
  //   return <OtherPackageContent />
  // }
  return (
    <div
      className={`${
        isMobile ? "min-h-[calc(100dvh-80px)] p-4 bg-[#F7F7F7]" : "h-full"
      } flex flex-col overflow-hidden`}
    >
      <div className="flex-1 overflow-x-hidden overflow-y-auto">
        <h1 className={`${isMobile ? "text-2xl" : "text-xl"} font-bold mb-4`}>
          {isMobile ? "Packaging Type" : "Your Package type"}
        </h1>

        <div className="flex flex-wrap gap-4">
          <PackageImageComponent
            key={selectedPackage?.alt}
            src={selectedPackage?.src}
            alt={selectedPackage?.alt}
            text={selectedPackage?.text}
            selectedPackage={selectedPackage}
            onClick={() => setSelectedPackage(selectedPackage)}
          />
        </div>

        <h2
          className={`${isMobile ? "text-2xl" : "text-xl"} font-bold mb-4 mt-4`}
        >
          Choose Package Weight
        </h2>
        {renderWeightOptions()}
        <div className="flex justify-center">
          {selectedPackageWeightOption && (
            <div className="flex flex-col items-center">
              <Image
                src={PackageDimesionNew}
                className={`${isMobile ? "w-[75%]" : "w-[250px]"}`}
                alt={"dimenstion"}
              />
              <span className="text-center text-[15px] text-[#808080]">
                Package should not exceed selected <br />
                weight, Maximum package dimensions allowed <br />L 40 x W 40 x H
                40 cm only.
              </span>
            </div>
          )}
        </div>
      </div>
      {renderNextButton()}
    </div>
  );
}
