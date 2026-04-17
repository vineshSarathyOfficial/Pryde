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
      <div className="h-[calc(100vh-200px)] flex flex-col p-4">
        <h2 className="text-2xl font-bold mb-6">Enter Promo Code</h2>
        <div className="flex flex-wrap gap-4">
          <input type="text" onChange={(e) => setPromoCode(e.target.value)} value={promoCode} placeholder='Enter Promo Code' className='pryde-other-input' />
        </div>
        <h2 className="text-2xl font-bold mb-4 mt-8">Your Coupons</h2>
        <div className='flex flex-wrap gap-4 mb-8 relative'>
          {couponList.map((coupon) => (
            <div key={coupon.id} className='flex items-center justify-center gap-2 cursor-pointer' onClick={() => setPromoCode(coupon.name)}>
                <Image src={Coupon} alt='coupon' width={40} height={40} />
            <div className="flex-1">
            <h3 className="font-bold text-lg mb-1">
              {coupon.name}
            </h3>
            <p className="text-gray-500 text-sm">
              {coupon.description}
            </p>
          </div>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-8">
          <button
            onClick={handleNext}
            className={`w-full bg-black text-white py-3 rounded-lg text-lg font-semibold ${promoCode ? '' : 'opacity-50 cursor-not-allowed'}`}
            disabled={!promoCode}
          >
            Next
          </button>
        </div>
      </div>
    )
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
