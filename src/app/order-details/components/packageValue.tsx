'use client';

import { useEffect, useState } from 'react';
import { PackageImageComponent } from '../../components/PackageImageComponent';
import { useMobileCheck } from '../../hooks/useMobileCheck';
import { useOrderDetailsStore } from '../../store/useOrderDetailsStore';
import { showNotification } from '@/app/components/NotificationAlert';

export default function PackageValueComponent({ onNext, selectedContent, setSelectedContent }: { onNext: () => void; selectedContent: any; setSelectedContent: (selectedContent: any) => void; }) {
  const { packageValue, setPackageValue } = useOrderDetailsStore();
  const isMobile = useMobileCheck();
  
  if (isMobile) {
    return (
      <div className="h-[calc(100vh-180px)] flex flex-col p-4">
        <div className='overflow-y-auto'>
        <h2 className="text-2xl font-bold mb-6">Your Package Content</h2>
        <div className="flex flex-wrap gap-4">
          <PackageImageComponent
            key={selectedContent?.[0]?.alt}
            src={selectedContent?.[0]?.src}
            alt={selectedContent?.[0]?.alt}
            text={selectedContent?.[0]?.text}
            selectedPackage={selectedContent}
            onClick={() => setSelectedContent(selectedContent)}
            infoIcon={selectedContent?.[0]?.alt === 'Premium'}
          />
        </div>
        <h2 className="text-2xl font-bold mb-4 mt-8">Package Value</h2>
        <div className='flex flex-wrap gap-4 mb-8 relative'>
          {/* <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span> */}
          <input type="number" onChange={(e) => setPackageValue(parseFloat(e.target.value) || 0)} value={packageValue || ''} placeholder='₹ 1000' className='pryde-value-input' />
        </div>
        </div>
        <div className="mt-auto pt-8">
          <button
            onClick={()=>{
              if(packageValue > 0) {
                onNext();
              }else{
                    showNotification({
          message: 'Please enter package value',
          type: 'error',
        })
              }
            }}
            className={`w-full bg-black text-white py-3 rounded-lg text-lg font-semibold`}
            // disabled={!(packageValue > 0)}
          >
            Next
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4">Your Package Content</h2>
      <div className="flex flex-wrap gap-4">
        <PackageImageComponent
          key={selectedContent?.[0]?.alt}
          src={selectedContent?.[0]?.src}
          alt={selectedContent?.[0]?.alt}
          text={selectedContent?.[0]?.text}
          selectedPackage={selectedContent}
          onClick={() => setSelectedContent(selectedContent)}
        />
      </div>
      <h2 className="text-xl font-semibold mb-4 mt-4">Package Value</h2>
      <div className='flex flex-wrap gap-4 mb-8 relative'>
        {/* <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span> */}
        <input type="number" onChange={(e) => setPackageValue(parseFloat(e.target.value) || 0)} value={packageValue || ''} placeholder='₹ 1000' className='pryde-value-input' />
      </div>


      <div className="flex justify-end mt-auto pt-8 ">
        <button
          onClick={onNext}
          className={`pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${packageValue > 0 ? '' : 'hidden'}`}
        >
          Next
        </button>
      </div>
    </div>
  );
};
