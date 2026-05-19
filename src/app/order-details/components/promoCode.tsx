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
  // {
  //   id: 2,
  //   name: 'Newyear15',
  //   description: 'Get 15% discount on your shipping',
  //   discount: 15,
  // },
]
if (isMobile) {
  return (
    <div className="flex h-[calc(100dvh-80px)] flex-col overflow-hidden bg-white">
      {/* SCROLLABLE CONTENT */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4">
        {/* TITLE */}
        <h2 className="mb-6 text-2xl font-bold">
          Enter Promo Code
        </h2>

        {/* INPUT */}
        <div className="mb-8">
          <div className="relative">
            <input
              type="text"
              onChange={(e) =>
                setPromoCode(
                  e.target.value
                )
              }
              value={promoCode}
              placeholder="Enter Promo Code"
              className="
                h-[56px]
                w-full
                rounded-2xl
                border
                border-gray-200
                bg-[#F7F7F7]
                px-4
                text-base
                font-semibold
                text-black
                outline-none
                transition-all
                duration-200

                placeholder:text-gray-400

                focus:border-black
                focus:bg-white
                focus:shadow-md
              "
            />

            {promoCode && (
              <button
                onClick={() =>
                  setPromoCode("")
                }
                className="
                  absolute
                  right-4
                  top-1/2
                  -translate-y-1/2
                  text-sm
                  font-semibold
                  text-gray-400
                "
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* COUPONS */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            Your Coupons
          </h2>

          <span className="text-sm text-gray-400">
            {
              couponList.length
            }{" "}
            available
          </span>
        </div>

        {/* COUPON LIST */}
        <div className="space-y-3 pb-4">
          {couponList.map(
            (coupon) => (
              <button
                key={coupon.id}
                onClick={() =>
                  setPromoCode(
                    coupon.name
                  )
                }
                className={`
                  flex
                  w-full
                  items-center
                  gap-3
                  rounded-2xl
                  border
                  p-4
                  text-left
                  transition-all
                  duration-200
                  active:scale-[0.98]

                  ${
                    promoCode ===
                    coupon.name
                      ? `
                        border-black
                        bg-gray-50
                        shadow-sm
                      `
                      : `
                        border-gray-200
                        bg-white
                      `
                  }
                `}
              >
                {/* ICON */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F7F7F7]">
                  <Image
                    src={Coupon}
                    alt="coupon"
                    width={24}
                    height={24}
                  />
                </div>

                {/* CONTENT */}
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-base font-bold text-black">
                    {coupon.name}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {
                      coupon.description
                    }
                  </p>
                </div>

                {/* APPLY */}
                <div
                  className={`
                    text-sm
                    font-bold

                    ${
                      promoCode ===
                      coupon.name
                        ? "text-black"
                        : "text-gray-400"
                    }
                  `}
                >
                  {promoCode ===
                  coupon.name
                    ? "Applied"
                    : "Apply"}
                </div>
              </button>
            )
          )}
        </div>
      </div>

      {/* FIXED BUTTON */}
      <div className="shrink-0 border-t border-gray-100 bg-white p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
        <button
          onClick={handleNext}
          className={`
            w-full
            rounded-2xl
            bg-black
            py-4
            text-lg
            font-semibold
            text-white
            transition-all
            duration-200
            active:scale-[0.98]

            ${
              promoCode
                ? ""
                : "cursor-not-allowed opacity-50"
            }
          `}
          disabled={!promoCode}
        >
          Next
        </button>
      </div>
    </div>
  );
}

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4">Enter Promo Code</h2>
      <div className="flex flex-wrap gap-4">
        <input type="text" onChange={(e) => setPromoCode(e.target.value)} value={promoCode} placeholder='Enter Promo Code' className='pryde-other-input' />
      </div>
      <h2 className="text-xl font-semibold mb-4 mt-4">Other (Please Specify)</h2>
      <div className='flex flex-wrap gap-4 mb-8 relative'>

      </div>


      <div className="flex justify-end mt-auto pt-8 ">
        <button
          onClick={handleNext}
          className={`pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${promoCode ? '' : 'hidden'}`}
        >
          Next
        </button>
      </div>
    </div>
  );
};
