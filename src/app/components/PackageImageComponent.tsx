"use client";

import Image from "next/image";
import React, { useState } from 'react';
import SmallInfo from '@/app/assests/smallinfo.svg';
import PremiumInfoModal from './PremiumInfoModal';
import Stars from '@/app/assests/premium/stars.png';

export const PackageImageComponent = ({
  src,
  alt,
  onClick,
  text,
  selectedPackage,
  infoIcon=false,
}: {
  src: any;
  alt: string;
  onClick?: () => void;
  text: string;
  selectedPackage?: { alt: string } | null;
  infoIcon?: boolean;
}) => {
  const [isPremiumInfoOpen, setIsPremiumInfoOpen] = useState(false);

  return (
    <div className="relative flex flex-col items-center max-w-[150px]">
        {infoIcon && (
          <button
            type="button"
            className="absolute premium-info flex items-center justify-center"
            aria-label="Premium package info"
            onClick={(e) => {
              // Prevent selecting the package when clicking the info icon
              e.stopPropagation();
              setIsPremiumInfoOpen(true);
            }}
          >
            <Image className="w-4 h-4" src={SmallInfo} alt="info" unoptimized />
          </button>
        )}
        {infoIcon && (
          <Image className="absolute premium-stars" src={Stars} alt="stars" unoptimized />
        )}

      <div
        className={`${infoIcon ? 'premium-border' : ''} package-image rounded flex items-center justify-center transition-all duration-300 cursor-pointer 
        ${alt === selectedPackage?.alt ? 'selected' : 'not-selected'}
        `}
        onClick={onClick}
      >
        <Image className="pryde-product-image" src={src} alt={alt} unoptimized />
      </div>
      <p className="package-title-text text-center mt-2">{text}</p>

      {/* Modal is fixed-position, so it overlays the full screen */}
      <PremiumInfoModal isOpen={isPremiumInfoOpen} onClose={() => setIsPremiumInfoOpen(false)} />
    </div>
  );
};
