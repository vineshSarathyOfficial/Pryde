'use client';

import { useState } from 'react';
import { PackageImageComponent } from '../../components/PackageImageComponent';
import { useMobileCheck } from '../../hooks/useMobileCheck';
import Coupon from '@/app/assests/coupon.svg';
import Image from 'next/image';

export default function PromoCode({ onNext, promoCode, setPromoCode }: { 
  onNext: () => void; 
  promoCode: string;
  setPromoCode: (promoCode: string) => void;
}) {
//   const [promoCode, setPromoCode] = useState('');
  const isMobile = useMobileCheck();
// console.log(selectedContent)
const handleNext = () =>{
//   setSelectedContent({...selectedContent,text:otherPackage})
  // console.log(selectedContent)
  onNext()
}
const couponList = [
  {
    id: 1,
    name: 'pryde25',
    description: 'Get upto 25% discount on your shipping',
    discount: 25,
  }
]
return (
  <div
    className={`${
      isMobile
        ? "flex h-[calc(100dvh-80px)] flex-col overflow-hidden bg-white"
        : "flex h-full flex-col overflow-hidden bg-white"
    }`}
  >
    {/* SCROLLABLE CONTENT */}
    <div
      className={`flex-1 overflow-y-auto overflow-x-hidden ${
        isMobile
          ? "p-4"
          : ""
      }`}
    >
      {/* TITLE */}
      <h2
        className={`${
          isMobile
            ? "mb-6 text-2xl"
            : "mb-6 text-3xl"
        } font-bold`}
      >
        Select Promo Code
      </h2>

      {/* SUBTITLE */}
      <p
        className={`${
          isMobile
            ? "mb-6 text-sm"
            : "mb-8 text-base"
        } text-gray-500`}
      >
        Choose one of the available offers
        below to save more on your delivery.
      </p>

      {/* COUPON LIST */}
{/* COUPON LIST */}
<div
  className={`${
    isMobile
      ? "space-y-3 pb-4"
      : "space-y-4"
  }`}
>
  {couponList.map(
    (coupon) => {
      const isSelected =
        promoCode ===
        coupon.name;

      return (
        <button
          key={coupon.id}
          onClick={() =>
            setPromoCode(
              isSelected
                ? ""
                : coupon.name
            )
          }
          className={`
            relative

            flex
            w-full
            items-center

            gap-4

            overflow-hidden

            rounded-2xl

            border

            text-left

            transition-all
            duration-200

            ${
              isSelected
                ? `
                  border-black
                  bg-gray-50
                `
                : `
                  border-gray-200
                  bg-white
                `
            }

            ${
              isMobile
                ? "p-4"
                : "p-5 hover:shadow-sm"
            }
          `}
        >
          {/* LEFT BAR */}
          <div
            className={`
              absolute
              left-0
              top-0

              h-full
              w-1

              ${
                isSelected
                  ? "bg-black"
                  : "bg-transparent"
              }
            `}
          />

          {/* ICON */}
          <div
            className={`
              flex
              shrink-0
              items-center
              justify-center

              rounded-2xl

              bg-[#F7F7F7]

              ${
                isMobile
                  ? "h-12 w-12"
                  : "h-14 w-14"
              }
            `}
          >
            <Image
              src={Coupon}
              alt="coupon"
              width={
                isMobile
                  ? 22
                  : 26
              }
              height={
                isMobile
                  ? 22
                  : 26
              }
            />
          </div>

          {/* CONTENT */}
          <div className="min-w-0 flex-1">

            {/* TITLE */}
            <div className="flex items-center gap-2">

              <h3
                className={`
                  truncate
                  font-bold
                  text-black

                  ${
                    isMobile
                      ? "text-base"
                      : "text-lg"
                  }
                `}
              >
                {coupon.name}
              </h3>

              <span
                className="
                  rounded-full

                  bg-green-100

                  px-2
                  py-1

                  text-[10px]
                  font-bold

                  text-green-700
                "
              >
                {
                  coupon.discount
                }
                % OFF
              </span>
            </div>

            {/* DESCRIPTION */}
            <p
              className={`
                mt-1
                text-gray-500

                ${
                  isMobile
                    ? "text-sm"
                    : "text-[15px]"
                }
              `}
            >
              {
                coupon.description
              }
            </p>
          </div>

          {/* CHECK */}
          <div
            className={`
              flex
              shrink-0
              items-center
              justify-center

              rounded-full

              transition-all

              ${
                isSelected
                  ? `
                    bg-black
                    text-white
                  `
                  : `
                    border
                    border-gray-300
                    bg-white
                  `
              }

              ${
                isMobile
                  ? "h-6 w-6"
                  : "h-7 w-7"
              }
            `}
          >
            {isSelected && (
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            )}
          </div>
        </button>
      );
    }
  )}
</div>
    </div>

    {/* FOOTER */}
    <div
      className={`shrink-0 ${
        isMobile
          ? `
            border-t
            border-gray-100
            bg-white
            p-4
            shadow-[0_-4px_12px_rgba(0,0,0,0.06)]
          `
          : `
            mt-6
            flex
            justify-end

            border-t
            border-gray-100

            pt-5
          `
      }`}
    >
      <button
        onClick={handleNext}
        className={`
          bg-black

          font-semibold
          text-white

          transition-all
          duration-200

          hover:bg-gray-800

          ${
            isMobile
              ? `
                w-full
                rounded-2xl
                py-4
                text-lg

                active:scale-[0.98]
              `
              : `
                rounded-2xl
                px-10
                py-4
                text-lg
              `
          }

          ${
            promoCode
              ? ""
              : "cursor-not-allowed opacity-50"
          }
        `}
        disabled={!promoCode}
      >
        Continue
      </button>
    </div>
  </div>
);
};
