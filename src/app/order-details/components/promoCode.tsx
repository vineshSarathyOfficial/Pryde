"use client";

import { useMobileCheck } from "../../hooks/useMobileCheck";
import Coupon from "@/app/assests/coupon.svg";
import Image from "next/image";

export default function PromoCode({
  onNext,
  promoCode,
  setPromoCode,
}: {
  onNext: () => void;
  promoCode: string;
  setPromoCode: (promoCode: string) => void;
}) {
  //   const [promoCode, setPromoCode] = useState('');
  const isMobile = useMobileCheck();
  // console.log(selectedContent)
  const handleNext = () => {
    //   setSelectedContent({...selectedContent,text:otherPackage})
    // console.log(selectedContent)
    onNext();
  };
  const couponList = [
    {
      id: 1,
      name: "pryde25",
      description: "Get upto 25% discount on your shipping",
      discount: 25,
    },
  ];
  return (
    <div
      className={`${
        isMobile
          ? "flex h-[calc(100dvh-80px)] flex-col overflow-hidden bg-white"
          : "flex h-full flex-col overflow-hidden bg-white px-6 py-6"
      }`}
    >
      {/* SCROLLABLE CONTENT */}
      <div
        className={`flex-1 overflow-hidden ${
          isMobile ? "overflow-y-auto p-4" : ""
        }`}
      >
        {/* TITLE */}
        <h2
          className={`${
            isMobile ? "mb-6 text-2xl" : "mb-3 text-xl"
          } font-bold text-black`}
        >
          Select Promo Code
        </h2>

        {/* SUBTITLE */}
        <p
          className={`${
            isMobile ? "mb-6 text-sm" : "mb-4 text-sm"
          } text-gray-500`}
        >
          Choose one of the available offers below to save more on your
          delivery.
        </p>

        {/* COUPON LIST */}
        {/* COUPON LIST */}
        <div className={`${isMobile ? "space-y-3 pb-4" : "space-y-4"}`}>
          {couponList.map((coupon) => {
            const isSelected = promoCode === coupon.name;

            return (
              <button
                key={coupon.id}
                onClick={() => setPromoCode(isSelected ? "" : coupon.name)}
                className={`relative flex w-full items-center gap-4 overflow-hidden rounded-2xl border text-left transition-all duration-200 ${
                  isSelected
                    ? "border-emerald-600 bg-[#EEFAF4]/60 ring-2 ring-emerald-500/10"
                    : "border-neutral-200 bg-white hover:border-emerald-250 hover:bg-[#F9FAFB]/80"
                } ${isMobile ? "p-4" : "p-5 hover:shadow-md"}`}
              >
                {/* LEFT BAR */}
                <div
                  className={`absolute top-0 left-0 h-full w-1 ${
                    isSelected ? "bg-emerald-600" : "bg-transparent"
                  }`}
                />

                {/* ICON */}
                <div
                  className={`flex shrink-0 items-center justify-center rounded-2xl transition-colors ${
                    isSelected ? "bg-white" : "bg-neutral-50"
                  } ${isMobile ? "h-12 w-12" : "h-14 w-14"}`}
                >
                  <Image
                    src={Coupon}
                    alt="coupon"
                    width={isMobile ? 22 : 26}
                    height={isMobile ? 22 : 26}
                  />
                </div>

                {/* CONTENT */}
                <div className="min-w-0 flex-1">
                  {/* TITLE */}
                  <div className="flex items-center gap-2">
                    <h3
                      className={`truncate font-bold text-black ${
                        isMobile ? "text-base" : "text-lg"
                      }`}
                    >
                      {coupon.name}
                    </h3>

                    <span className="rounded-full bg-emerald-100 px-2.5 py-1 text-[10px] font-bold text-emerald-800">
                      {coupon.discount}% OFF
                    </span>
                  </div>

                  {/* DESCRIPTION */}
                  <p
                    className={`mt-1 text-gray-500 font-semibold ${
                      isMobile ? "text-sm" : "text-[15px]"
                    }`}
                  >
                    {coupon.description}
                  </p>
                </div>

                {/* CHECK */}
                <div
                  className={`flex shrink-0 items-center justify-center rounded-full transition-all border ${
                    isSelected
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : "border-gray-300 bg-white"
                  } ${isMobile ? "h-6 w-6" : "h-7 w-7"}`}
                >
                  {isSelected && (
                    <svg
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      strokeWidth="3"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* FOOTER */}
      <div
        className={`shrink-0 ${
          isMobile
            ? "border-t border-gray-100 bg-white p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]"
            : "mt-4 flex justify-end border-t border-neutral-100 pt-4"
        }`}
      >
        <button
          onClick={handleNext}
          className={`font-bold text-white transition-all duration-200 ${
            isMobile
              ? "w-full bg-black rounded-2xl py-4 text-lg active:scale-[0.98]"
              : "rounded-2xl bg-neutral-900 hover:bg-black hover:shadow-md px-10 py-3.5 text-base active:scale-[0.98]"
          } ${promoCode ? "" : "cursor-not-allowed opacity-50"}`}
          disabled={!promoCode}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
