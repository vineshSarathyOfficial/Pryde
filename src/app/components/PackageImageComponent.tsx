"use client";

import Image from "next/image";
import React, { useState } from "react";

import SmallInfo from "@/app/assests/smallinfo.svg";
import PremiumInfoModal from "./PremiumInfoModal";
import Stars from "@/app/assests/premium/stars.png";
import { useMobileCheck } from "../hooks/useMobileCheck";

export const PackageImageComponent = ({
  src,
  alt,
  onClick,
  text,
  selectedPackage,
  infoIcon = false,
  width= '',
  selectedDefault = false
}: {
  src: any;
  alt: string;
  onClick?: () => void;
  text: string;
  selectedPackage?: {
    alt: string;
  } | null;
  infoIcon?: boolean;
  width?: string;
  selectedDefault?: boolean;
}) => {
  const [isPremiumInfoOpen, setIsPremiumInfoOpen] = useState(false);
  const isMobile = useMobileCheck();

  return (
    <div className="relative flex max-w-[150px] flex-col items-center">
      {/* INFO ICON */}
      {infoIcon && (
        <button
          type="button"
          className="premium-info z-20 flex items-center justify-center rounded-full transition active:scale-90"
          aria-label="Premium package info"
          onClick={(e) => {
            e.stopPropagation();

            setIsPremiumInfoOpen(true);
          }}
        >
          <Image className="h-4 w-4" src={SmallInfo} alt="info" unoptimized />
        </button>
      )}

      {/* STARS */}
      {infoIcon && (
        <Image
          className="premium-stars pointer-events-none"
          src={Stars}
          alt="stars"
          unoptimized
        />
      )}

      {/* CARD */}
      <div
        className={`
            ${infoIcon ? "premium-border" : ""}
            package-image
            rounded
            flex
            items-center
            justify-center
            cursor-pointer
            transition-all
            duration-200
            select-none
            hover:scale-[1.03]
            hover:shadow-md
            active:scale-[0.96]
            border-transparent
            bg-[#F5F5F5]
            ${
              alt === selectedPackage?.alt || selectedDefault
                ? `
                  selected
                  
                  shadow-lg
                `
                : `
                  not-selected
                `
            }
          `}
        onClick={onClick}
      >
        <Image
        style={{width:width?width+'%':''}}
          className={`
            ${isMobile ? "" : "max-w-[90px] max-h-[100px] object-contain"}
              
              pryde-product-image
              transition-transform
              duration-200
              pointer-events-none
              
              
              group-hover:scale-105
            `}
          src={src}
          alt={alt}
          unoptimized
        />
      </div>

      {/* TITLE */}
      <p className="package-title-text mt-2 text-center transition-colors duration-200">
        {text}
      </p>

      {/* MODAL */}
      <PremiumInfoModal
        isOpen={isPremiumInfoOpen}
        onClose={() => setIsPremiumInfoOpen(false)}
      />
    </div>
  );
};
