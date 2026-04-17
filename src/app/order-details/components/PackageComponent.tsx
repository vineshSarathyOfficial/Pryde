'use client';

import { useMobileCheck } from '../../hooks/useMobileCheck';
import Envelope from '../../assests/package-type/envelope.png';
import Box from '../../assests/package-type/box.png';
// import Baggage from '../../assests/package-type/baggage.svg';
// import Backpack from '../../assests/package-type/backpack.svg';
import PaperBag from '../../assests/package-type/paperBag.png'
import Others from '../../assests/package-type/others.png';
import Restricted from '../../assests/package-type/restricted.png';
import { PackageImageComponent } from '../../components/PackageImageComponent';
import { showNotification } from '@/app/components/NotificationAlert';

interface PackageItem {
  src: any;
  alt: string;
  text: string;
}

interface Props {
  onNext: () => void;
  selectedPackage: PackageItem;
  setSelectedPackage: (pkg: PackageItem) => void;
}

export default function PackageComponent({ onNext, selectedPackage, setSelectedPackage }: Props) {
  const isMobile = useMobileCheck();

  const packageType: PackageItem[] = [
    { src: Envelope, alt: 'Envelope', text: 'Envelope / Pouch' },
    { src: Box, alt: 'Box', text: 'Box / Carton' },
    { src: PaperBag, alt: 'Baggage', text: 'Paper Bag / Shopping Bag' },
    // { src: Backpack, alt: 'Backpack', text: 'Backpack / Hand Bag' },
    { src: Others, alt: 'Others', text: 'Others' },
    { src: Restricted, alt: 'Restricted', text: 'Restricted Items' },
  ];

  const renderPackageGrid = () => (
    <div className={`${isMobile ? 'grid grid-cols-3' : 'flex flex-wrap'} gap-4`}>
      {packageType.map((item) => (
        <PackageImageComponent
          key={item.alt}
          src={item.src}
          alt={item.alt}
          text={item.text}
          selectedPackage={selectedPackage}
          onClick={() => setSelectedPackage(item)}
        />
      ))}
    </div>
  );

  const renderNextButton = () => (
    <div className={`${isMobile ? 'mt-auto pt-8' : 'flex justify-end mt-auto pt-8'}`}>
      <button
        onClick={()=>{
          if(!Boolean(selectedPackage.alt)){
            showNotification({
              message: 'Please select a package type',
              type: 'error',
            })
            return;
          }
          onNext()
        }}
        className={`${
          isMobile
            ? 'w-full bg-black text-white py-3 rounded-lg text-lg font-semibold'
            : `pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${selectedPackage ? '' : 'hidden'}`
        }`}
      >
        Next
      </button>
    </div>
  );

  return (
    <div className={`${isMobile ? 'h-[calc(100vh-180px)] p-4' : 'h-full'} flex flex-col`}>
      <div className='overflow-y-auto'>
      <h2 className={`${isMobile ? 'text-2xl' : 'text-xl'} font-bold mb-4`}>Select Packaging Type</h2>
      {renderPackageGrid()}
      </div>
      {renderNextButton()}
    </div>
  );
}
