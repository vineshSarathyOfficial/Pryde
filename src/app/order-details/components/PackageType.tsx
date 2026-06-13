"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { PackageImageComponent } from "../../components/PackageImageComponent";
import { useMobileCheck } from "../../hooks/useMobileCheck";
import { useOrderDetailsStore } from "../../store/useOrderDetailsStore";
import RestrictedItem from "./RestrictedItem";
import PackageDimesionNew from "../../assests/gpt/box_dimensions.png";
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
    <div className="mb-4 flex w-fit flex-wrap gap-4 rounded-[24px] bg-white p-3 text-center shadow-sm">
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
              className={`pryde-option-btn flex justify-center rounded ${isSelected ? "selected" : ""}`}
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
        isMobile ? "sticky bottom-0 pt-3 pb-2" : "mt-auto flex justify-end pt-8"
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
            : `pryde-next-btn rounded-lg bg-black px-6 py-2 text-white hover:bg-gray-800 ${selectedPackageWeightOption ? "" : "hidden"}`
        }`}
      >
        Next
      </button>
    </div>
  );
  if (packageType.alt === "Restricted") {
    return <RestrictedItem />;
  }

  // ─── MOBILE ──────────────────────────────────────────
  if (isMobile) {
    return (
      <div className="min-h-[calc(100dvh-80px)] bg-[#F7F7F7] p-4 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto">
          <div className="mb-4">
            <h1 className="text-2xl font-bold">Packaging Type</h1>
          </div>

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

          <h1 className="text-2xl mt-4 mb-4 font-bold">Choose Package Weight</h1>
          <div className="mb-4 flex w-fit flex-wrap gap-4 rounded-[24px] bg-white p-3 text-center shadow-sm">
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
                    className={`pryde-option-btn flex justify-center rounded ${isSelected ? "selected" : ""}`}
                  >
                    <span className={`subheaders ${isSelected ? "selected" : ""}`}>
                      {content}
                    </span>
                    <span className="headers">kg</span>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center">
            {selectedPackageWeightOption && (
              <div className="flex flex-col items-center">
                <Image
                  src={PackageDimesionNew}
                  className="w-[75%]"
                  alt="dimension"
                />
                <span className="text-center text-[15px] text-[#808080]">
                  Package should not exceed selected weight,{" "}
                  Maximum package dimensions allowed L 40 x W 40 x H 40 cm only.
                </span>
              </div>
            )}
          </div>
        </div>

        {/* MOBILE NEXT BUTTON */}
        <div className="sticky bottom-0 pt-3 pb-2">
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
            className="w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white shadow-lg transition active:scale-[0.98]"
          >
            Next
          </button>
        </div>
      </div>
    );
  }

  // ─── DESKTOP ─────────────────────────────────────────
  return (
    <div className="flex h-full flex-col overflow-hidden px-6 py-5">
      {/* HEADER */}
      <h1 className="mb-4 text-xl font-bold text-black">Your Package Type</h1>

      {/* BODY */}
      <div className="flex flex-1 flex-col overflow-hidden">

        {/* SELECTED PACKAGE */}
        <div className="mb-4 flex flex-wrap gap-4">
          <PackageImageComponent
            key={selectedPackage?.alt}
            src={selectedPackage?.src}
            alt={selectedPackage?.alt}
            text={selectedPackage?.text}
            selectedPackage={selectedPackage}
            onClick={() => setSelectedPackage(selectedPackage)}
          />
        </div>

        {/* WEIGHT HEADING */}
        <p className="mb-3 text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Choose Package Weight
        </p>

        {/* WEIGHT CARDS — pile/stack design */}
        <div className="flex gap-3">
          {optionAvailable.map((key, index) => {
            const { heading, content } =
              packageTypeContent[key as keyof typeof packageTypeContent];
            const isSelected = selectedPackageWeightOption === heading;

            return (
              <button
                key={key}
                onClick={() => {
                  const option =
                    packageTypeContent[key as keyof typeof packageTypeContent];
                  setSelectedPackageWeightOption(option.heading);
                }}
                style={{ marginTop: index === 0 ? 0 : "-1px" }}
                className={`relative flex w-[200px] items-center justify-between rounded-2xl border-2 px-5 py-4 transition-all duration-200 ${
                  isSelected
                    ? "z-10 border-black bg-black text-white shadow-xl"
                    : "z-0 border-gray-200 bg-white text-black shadow-[0_4px_12px_rgba(0,0,0,0.06)] hover:z-10 hover:border-gray-300 hover:shadow-md"
                } ${index === 0 ? "" : "mt-3"}`}
              >
                {/* LEFT — icon + label */}
                <div className="flex items-center gap-3">
                  {/* WEIGHT ICON */}
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${isSelected ? "bg-white/15" : "bg-gray-100"}`}>
                    <svg
                      className={`h-5 w-5 ${isSelected ? "text-white" : "text-gray-500"}`}
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                        d="M3 10h18M9 10V6a3 3 0 016 0v4M5 10l1 10h12l1-10" />
                    </svg>
                  </div>

                  <div className="text-left">
                    <p className="text-base font-bold leading-none">{content} kg</p>
                    <p className={`mt-1 text-[11px] font-medium ${isSelected ? "text-white/60" : "text-gray-400"}`}>
                      Weight range
                    </p>
                  </div>
                </div>

                {/* RIGHT — radio indicator */}
                <div className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                  isSelected
                    ? "border-white bg-transparent"
                    : "border-gray-300 bg-transparent"
                }`}>
                  {isSelected && (
                    <div className="h-2.5 w-2.5 rounded-full bg-white" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* DIMENSION INFO — only when weight is selected */}
        {selectedPackageWeightOption && (
          <div className="mt-5 flex items-center gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4">
            <Image
              src={PackageDimesionNew}
              className="w-[150px] shrink-0 object-contain"
              alt="dimension"
            />
            <div>
              <p className="mb-1 text-[13px] font-semibold text-gray-800">
                Package Size Limit
              </p>
              <p className="text-[12px] leading-5 text-gray-500">
                Should not exceed selected weight.{" "}
                Max dimensions:{" "}
                <br />
                <strong className="text-gray-700">L 40 × W 40 × H 40 cm</strong>
              </p>
            </div>
          </div>
        )}

        {/* NEXT BUTTON */}
        <div className="mt-auto flex justify-end pt-3">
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
            className={`pryde-next-btn rounded-xl bg-black px-8 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 active:scale-[0.98] ${
              selectedPackageWeightOption ? "" : "hidden"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
