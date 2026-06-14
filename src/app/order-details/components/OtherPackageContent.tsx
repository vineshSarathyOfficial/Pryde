"use client";

import { useState } from "react";
import { PackageImageComponent } from "../../components/PackageImageComponent";
import { useMobileCheck } from "../../hooks/useMobileCheck";

export default function OtherPackageContent({
  onNext,
  selectedContent,
  setSelectedContent,
}: {
  onNext: () => void;
  selectedContent: {
    src: string;
    alt: string;
    text: string;
  };
  setSelectedContent: (selectedContent: {
    src: string;
    alt: string;
    text: string;
  }) => void;
}) {
  const [otherPackage, setOtherPackage] = useState("");
  const isMobile = useMobileCheck();
  // console.log(selectedContent)
  const handleNext = () => {
    setSelectedContent({ ...selectedContent, text: otherPackage });
    // console.log(selectedContent)
    onNext();
  };
  if (isMobile) {
    return (
      <div className="flex h-[calc(100dvh-80px)] flex-col overflow-hidden p-4">
        {/* ONLY THIS SCROLLS */}
        <div className="flex-1 overflow-x-hidden overflow-y-auto">
          <h1 className="mb-6 text-2xl font-bold">Choose Package Content</h1>

          <div className="flex flex-wrap gap-4">
            <PackageImageComponent
              key={selectedContent?.alt}
              src={selectedContent?.src}
              alt={selectedContent?.alt}
              text={selectedContent?.text}
              selectedPackage={selectedContent}
              onClick={() => setSelectedContent(selectedContent)}
            />
          </div>

          <h2 className="mt-8 mb-4 text-2xl font-bold">
            Other (Please Specify)
          </h2>

          {/* INPUT */}
          <div className="relative mb-8">
            <input
              type="text"
              onChange={(e) => setOtherPackage(e.target.value)}
              value={otherPackage}
              placeholder="Specify package Content"
              className="h-[58px] w-full rounded-2xl border border-gray-200 bg-[#F7F7F7] px-4 text-[16px] font-medium text-black transition-all duration-200 outline-none placeholder:text-gray-400 focus:border-black focus:bg-white focus:shadow-lg"
            />
          </div>
        </div>

        {/* FIXED BUTTON */}
        <div className="shrink-0 border-t border-gray-100 pt-3 pb-2">
          <button
            onClick={handleNext}
            className={`w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white shadow-lg transition active:scale-[0.98] ${
              otherPackage ? "" : `cursor-not-allowed`
            } `}
            disabled={!otherPackage}
          >
            Next
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col overflow-hidden px-6 py-6">
      <div className={`flex-1 overflow-hidden pb-4 ${isMobile ? "overflow-y-auto" : ""}`}>
        <div className="mb-6">
          <h2 className="text-xl font-bold text-black">Choose Package Content</h2>
          <p className="mt-1.5 text-sm text-gray-500">Specify what you are shipping</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <PackageImageComponent
            key={selectedContent?.alt}
            src={selectedContent?.src}
            alt={selectedContent?.alt}
            text={selectedContent?.text}
            selectedPackage={selectedContent}
            onClick={() => setSelectedContent(selectedContent)}
          />
        </div>
        <h2 className="mt-4 mb-4 text-xl font-bold text-black">
          Other (Please Specify)
        </h2>
        <div className="relative mb-8 flex flex-wrap gap-4">
          {/* <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span> */}
          <input
            type="text"
            onChange={(e) => setOtherPackage(e.target.value)}
            value={otherPackage}
            placeholder="Specify package Content"
            className="pryde-other-input"
          />
        </div>
      </div>

      <div className="mt-auto flex justify-end pt-4">
        <button
          onClick={handleNext}
          className={`rounded-2xl bg-neutral-900 px-10 py-3.5 text-sm font-bold text-white shadow-md hover:bg-black hover:shadow-lg active:scale-[0.98] transition-all duration-200 ${
            otherPackage ? "" : "hidden"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
