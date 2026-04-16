'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { PackageImageComponent } from '../../components/PackageImageComponent';
import { useMobileCheck } from '../../hooks/useMobileCheck';
import { useOrderDetailsStore } from '../../store/useOrderDetailsStore';
import RestrictedItem from './RestrictedItem';
import OtherPackageContent from './OtherPackageContent';
import PackageDimesion from '../../assests/package-type/dimension.png';
import { showNotification } from '@/app/components/NotificationAlert';

interface PackageType {
  src: string;
  alt: string;
  text: string;
}

interface Props {
  onNext: () => void;
  selectedPackage: PackageType;
  setSelectedPackage: (pkg: PackageType) => void;
}

export const packageTypeContent = {
  XS: { heading: 'XS', content: '0 - 0.5 Kg' },
  S: { heading: 'S', content: '0.5 - 2 Kg' },
  L: { heading: 'L', content: '0 - 3 Kg' },
  XL: { heading: 'XL', content: '3 - 5 Kg' },
};

export default function PackageTypeComponent({
  onNext,
  selectedPackage,
  setSelectedPackage,
}: Props) {
  const isMobile = useMobileCheck();
  const { selectedPackageWeightOption, setSelectedPackageWeightOption, packageType } = useOrderDetailsStore();
  const [optionAvailable, setOptionAvailable] = useState<string[]>(['XS', 'S']);
  // const otherPackage = packageType.alt === 'Others';
// console.log(selectedPackageWeightOption,selectedPackage)
  useEffect(() => {
    const alt = selectedPackage?.alt;
    if (alt === 'Envelope') {
      setOptionAvailable(['XS', 'S']);
    } else {
      setOptionAvailable(['L', 'XL']);
    }
  }, [selectedPackage]);

  const renderWeightOptions = () => (
    <div className="flex flex-wrap gap-4 mb-8">
      {optionAvailable.map((key) => {
        const { heading, content } = packageTypeContent[key as keyof typeof packageTypeContent];
        const isSelected = selectedPackageWeightOption === heading;

        return (
          <div key={key}>
            <button
              onClick={() => {
                const option = packageTypeContent[key as keyof typeof packageTypeContent];
                setSelectedPackageWeightOption(option.heading);
              }}
              className={`pryde-option-btn rounded ${isSelected ? 'selected' : ''}`}
            >
              <span className="headers">{heading}</span>
              <span className={`subheaders ${isSelected ? 'selected' : ''}`}>{content}</span>
            </button>
          </div>
        );
      })}
    </div>
  );


  const renderNextButton = () => (
    <div className={`${isMobile ? 'mt-auto' : 'flex justify-end mt-auto'} pt-8`}>
      <button
        onClick={()=>{
          if(selectedPackageWeightOption) {
            onNext();
          }else{
                  showNotification({
        message: 'Please choose package weight',
        type: 'error',
      })
          }
        }}
        // disabled={!selectedPackageWeightOption}
        className={`${isMobile
            ? 'w-full bg-black text-white py-3 rounded-lg text-lg font-semibold'
            : `pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${selectedPackageWeightOption ? '' : 'hidden'}`
          }`}
      >
        Next
      </button>
    </div>
  );
  if (packageType.alt === 'Restricted') {
    return <RestrictedItem />
  }
  // if(otherPackage) {
  //   return <OtherPackageContent />
  // }
  return (
    <div className={`${isMobile ? 'h-[calc(100vh-180px)] p-4' : 'h-full'} flex flex-col`}>
      <div className='overflow-y-auto'>
        <h2 className={`${isMobile ? 'text-2xl' : 'text-xl'} font-bold mb-4`}>
          {isMobile ? 'Packaging Type' : 'Your Package type'}
        </h2>

        <div className="flex flex-wrap gap-4">
          <PackageImageComponent
            key={selectedPackage?.alt}
            src={selectedPackage?.src}
            alt={selectedPackage?.alt}
            text={selectedPackage?.text}
            selectedPackage={selectedPackage}
            onClick={() => setSelectedPackage(selectedPackage)}
          />
        </div>

        <h2 className={`${isMobile ? 'text-2xl' : 'text-xl'} font-bold mb-4 mt-8`}>Choose Package Weight</h2>
        {renderWeightOptions()}
        <div className="flex justify-center">
         {selectedPackageWeightOption && <Image src={PackageDimesion} alt={'dimenstion'} /> } 
        </div>
      </div>
      {renderNextButton()}
    </div>
  );
}
