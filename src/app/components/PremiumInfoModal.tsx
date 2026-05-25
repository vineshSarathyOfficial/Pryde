"use client";

import React, { useEffect, useMemo, useCallback } from "react";
import Image, { StaticImageData } from "next/image";
import { X } from "lucide-react";
import Step1 from "@/app/assests/premium/step1.png";
import Step2 from "@/app/assests/premium/step2.png";
import Step3 from "@/app/assests/gpt/sealed_flat_box.png";
import Step4 from "@/app/assests/gpt/package_handover.png";

type PremiumStep = {
  title: string;
  subtitle?: string;
  imageSrc?: StaticImageData | string;
};

interface PremiumInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNext?: () => void;
  steps?: PremiumStep[];
}

export default function PremiumInfoModal({
  isOpen,
  onClose,
  onNext,
  steps,
}: PremiumInfoModalProps) {
  const defaultSteps: PremiumStep[] = useMemo(
    () => [
      { title: "Step 1 - Parcel Picked Up", imageSrc: Step1 },
      { title: "Step 2 - Bubble Wrapped", imageSrc: Step2 },
      { title: "Step 3 - Packed & Sealed in Bubble Envelope", imageSrc: Step3 },
      { title: "Step 4 - Safe & Secure Delivery", imageSrc: Step4 },
    ],
    [],
  );

  const data = steps?.length ? steps : defaultSteps;

  const handleEsc = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, handleEsc]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/60 p-4"
      onMouseDown={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="How Premium Package Works"
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="relative p-6 pb-4">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-700 hover:text-gray-900"
            aria-label="Close"
            type="button"
          >
            <X className="h-6 w-6" />
          </button>
          <h2 className="text-3xl font-extrabold tracking-tight">
            How Premium Package Works
          </h2>
        </div>

        <div className="px-6 pb-6">
          <div className="grid grid-cols-2 gap-4">
            {data.map((s, idx) => (
              <div key={idx} className="flex flex-col gap-3 rounded-2xl p-3">
                <div className="flex aspect-square items-center justify-center overflow-hidden rounded-xl border-2 border-[#c7a78b] bg-white">
                  {s.imageSrc ? (
                    typeof s.imageSrc === "string" ? (
                      <img
                        src={s.imageSrc}
                        alt={s.title}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Image
                        src={s.imageSrc}
                        alt={s.title}
                        className="h-full w-full object-contain"
                        unoptimized
                      />
                    )
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-50 text-sm text-gray-400">
                      Image
                    </div>
                  )}
                </div>
                <div
                  className="package-title-text text-center leading-snug"
                  style={{ width: "100%" }}
                >
                  {s.title}
                </div>
                {/* {s.subtitle ? <div className="text-center text-gray-600">{s.subtitle}</div> : null} */}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              if (onNext) onNext();
              onClose();
            }}
            className="mt-4 w-full rounded-lg bg-[#F8A023] py-3 text-lg font-semibold text-white"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
