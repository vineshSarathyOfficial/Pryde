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
      <div className="flex min-h-[calc(100dvh-80px)] flex-col overflow-hidden bg-[#F7F7F7] p-4">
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

          <h1 className="mt-4 mb-4 text-2xl font-bold">Choose Package Weight</h1>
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
        <p className="mb-3 text-sm font-semibold tracking-wide text-gray-500 uppercase">
          Choose Package Weight
        </p>

        {/* WEIGHT CARDS — pile/stack design */}
        <div className="flex gap-4">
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
                className={`relative flex w-[220px] items-center justify-between rounded-[22px] border-2 px-5 py-4 transition-all duration-200 ${
                  isSelected
                    ? "z-10 border-emerald-600 bg-[#EEFAF4] text-neutral-900 shadow-md ring-2 ring-emerald-500/10"
                    : "z-0 border-neutral-200 bg-white text-neutral-800 shadow-[0_4px_12px_rgba(0,0,0,0.04)] hover:border-emerald-200 hover:shadow-md"
                }`}
              >
                {/* LEFT — icon + label */}
                <div className="flex items-center gap-3">
                  {/* WEIGHT ICON */}
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${isSelected ? "bg-emerald-600 text-white" : "bg-neutral-100 text-neutral-500"}`}>
                    <svg
                      className="h-5 w-5"
                      fill="none" stroke="currentColor" viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
                        d="M3 10h18M9 10V6a3 3 0 016 0v4M5 10l1 10h12l1-10" />
                    </svg>
                  </div>

                  <div className="text-left">
                    <p className="text-base leading-none font-bold">{content} kg</p>
                    <p className={`mt-1 text-[11px] font-semibold transition-colors ${isSelected ? "text-emerald-700" : "text-gray-400"}`}>
                      Weight range
                    </p>
                  </div>
                </div>

                {/* RIGHT — radio indicator */}
                <div className={`flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all duration-200 ${
                  isSelected
                    ? "border-emerald-600 bg-transparent"
                    : "border-gray-300 bg-transparent"
                }`}>
                  {isSelected && (
                    <div className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* DIMENSION INFO — only when weight is selected */}
        {selectedPackageWeightOption && (
          <div className="mt-6 flex items-center gap-5 rounded-2xl border border-neutral-100 bg-[#FAFDFB]/75 p-5 shadow-xs backdrop-blur-xs max-w-lg">
            <Image
              src={PackageDimesionNew}
              className="w-[120px] shrink-0 object-contain"
              alt="dimension"
            />
            <div className="text-left">
              <p className="mb-1 text-sm font-bold text-neutral-800">
                Package Size Limit
              </p>
              <p className="text-[12px] leading-5 font-semibold text-neutral-500">
                Should not exceed selected weight limit.{" "}
                <br />
                Max allowed dimensions:{" "}
                <strong className="text-neutral-800 font-bold">L 40 × W 40 × H 40 cm</strong>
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
            className={`rounded-2xl bg-neutral-900 px-10 py-3.5 text-sm font-bold text-white shadow-md hover:bg-black hover:shadow-lg active:scale-[0.98] transition-all duration-200 ${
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
