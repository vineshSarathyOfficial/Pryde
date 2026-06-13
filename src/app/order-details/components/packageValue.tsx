"use client";

import { PackageImageComponent } from "../../components/PackageImageComponent";

import { useMobileCheck } from "../../hooks/useMobileCheck";

import { useOrderDetailsStore } from "../../store/useOrderDetailsStore";

import { showNotification } from "@/app/components/NotificationAlert";

export default function PackageValueComponent({
  onNext,
  selectedContent,
  setSelectedContent,
}: {
  onNext: () => void;

  selectedContent: any;

  setSelectedContent: (selectedContent: any) => void;
}) {
  const { packageValue, setPackageValue } = useOrderDetailsStore();

  const isMobile = useMobileCheck();

  // MOBILE
  if (isMobile) {
    return (
      <div className="flex h-[calc(100dvh-80px)] flex-col overflow-hidden bg-[#F6F7F9] p-4">
        {/* ONLY THIS SCROLLS */}
        <div className="flex-1 overflow-x-hidden overflow-y-auto">
          <h1 className="mb-6 text-2xl font-bold">Your Package Content</h1>

          <div className="flex flex-wrap gap-4">
            <PackageImageComponent
              key={selectedContent?.[0]?.alt}
              src={selectedContent?.[0]?.src}
              alt={selectedContent?.[0]?.alt}
              text={selectedContent?.[0]?.text}
              selectedPackage={selectedContent}
              onClick={() => setSelectedContent(selectedContent)}
              selectedDefault={true}
              infoIcon={selectedContent?.[0]?.alt === "Premium"}
            />
          </div>

          <h1 className="mt-8 mb-4 text-2xl font-bold">Package Value</h1>

          {/* INPUT */}
          <div className="relative mb-8">
            {/* RUPEE */}
            <div className="absolute top-1/2 left-4 z-10 -translate-y-1/2 text-lg font-semibold text-black">
              ₹
            </div>

            <input
              type="number"
              inputMode="numeric"
              value={packageValue || ""}
              onChange={(e) => setPackageValue(parseFloat(e.target.value) || 0)}
              placeholder="1000"
              className="h-[58px] w-full [appearance:textfield] rounded-2xl border border-gray-200 bg-white pr-4 pl-11 text-lg font-semibold text-black transition-all duration-200 outline-none placeholder:text-gray-400 focus:border-black focus:bg-white focus:shadow-lg [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
            />
          </div>
        </div>

        {/* FIXED BUTTON */}
        <div className="shrink-0 border-t border-gray-100 pt-3 pb-2">
          <button
            onClick={() => {
              if (packageValue > 0) {
                onNext();
              } else {
                showNotification({
                  message: "Please enter package value",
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

  // DESKTOP
  return (
    <div className="flex h-full flex-col overflow-hidden px-6 py-4">
      <h1 className="mb-3 text-xl font-bold text-black">Your Package Content</h1>

      <div className="flex flex-wrap gap-4">
        <PackageImageComponent
          key={selectedContent?.[0]?.alt}
          src={selectedContent?.[0]?.src}
          alt={selectedContent?.[0]?.alt}
          text={selectedContent?.[0]?.text}
          selectedPackage={selectedContent}
          onClick={() => setSelectedContent(selectedContent)}
          selectedDefault={true}
          infoIcon={selectedContent?.[0]?.alt === "Premium"}
        />
      </div>

      <h1 className="mt-4 mb-3 text-xl font-bold text-black">Package Value</h1>

      {/* INPUT */}
      <div className="relative mb-4 max-w-md">
        {/* RUPEE */}
        <div className="absolute top-1/2 left-4 z-10 -translate-y-1/2 text-lg font-semibold text-gray-500">
          ₹
        </div>

        <input
          type="number"
          inputMode="numeric"
          value={packageValue || ""}
          onChange={(e) => setPackageValue(parseFloat(e.target.value) || 0)}
          placeholder="1000"
          className="h-[56px] w-full [appearance:textfield] rounded-2xl border border-gray-200 bg-[#F7F7F7] pr-4 pl-11 text-lg font-semibold text-black transition-all duration-200 outline-none placeholder:text-gray-400 focus:border-black focus:bg-white focus:shadow-lg [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
      </div>

      <div className="mt-auto flex justify-end pt-3">
        <button
          onClick={onNext}
          className={`pryde-next-btn rounded-lg bg-black px-6 py-2 text-white hover:bg-gray-800 ${
            packageValue > 0 ? "" : "hidden"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
