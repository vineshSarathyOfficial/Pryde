'use client';

import { PackageImageComponent } from '../../components/PackageImageComponent';
import Books from '../../assests/package-contnet/books.svg';
import Clothes from '../../assests/package-contnet/clothes.svg';
import Consumables from '../../assests/package-contnet/consumables.svg';
import Electronics from '../../assests/package-contnet/electronics.svg';
import HouseHolds from '../../assests/package-contnet/house-hold.svg';
import Sports from '../../assests/package-contnet/sports.svg';
import Others from '../../assests/package-type/others.svg';
import { useMobileCheck } from '../../hooks/useMobileCheck';

interface PackageContentItem {
  src: string;
  alt: string;
  text: string;
}

interface Props {
  onNext: () => void;
  selectedContent: PackageContentItem;
  setSelectedContent: (content: PackageContentItem) => void;
}

export default function PackageContentComponent({ onNext, selectedContent, setSelectedContent }: Props) {
  const isMobile = useMobileCheck();

  const packageContent: PackageContentItem[] = [
    { src: Books, alt: 'Books', text: 'Books & Documents' },
    { src: Clothes, alt: 'Clothes', text: 'Clothes & Personal Items' },
    { src: HouseHolds, alt: 'HouseHolds', text: 'Household Items' },
    { src: Sports, alt: 'Sports', text: 'Sports Equipment' },
    { src: Consumables, alt: 'Consumables', text: 'Consumables' },
    { src: Electronics, alt: 'Electronics', text: 'Electronics' },
    { src: Others, alt: 'Others', text: 'Others' },
  ];

  const renderContentGrid = () => (
    <div className={`${isMobile ? 'grid grid-cols-3' : 'flex flex-wrap'} gap-4`}>
      {packageContent.map((item) => (
        <PackageImageComponent
          key={item.alt}
          src={item.src}
          alt={item.alt}
          text={item.text}
          selectedPackage={selectedContent}
          onClick={() => setSelectedContent(item)}
        />
      ))}
    </div>
  );

  const renderNextButton = () => (
    <div className={`${isMobile ? 'mt-auto pt-8' : 'flex justify-end mt-auto pt-8'}`}>
      <button
        onClick={onNext}
        disabled={!selectedContent}
        className={`${
          isMobile
            ? `w-full bg-black text-white py-3 rounded-lg text-lg font-semibold ${selectedContent ? '' : 'hidden'}`
            : `pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${selectedContent ? '' : 'hidden'}`
        } ${!selectedContent ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        Next
      </button>
    </div>
  );

  return (
    <div className={`${isMobile ? 'h-[calc(100vh-180px)] p-4' : 'h-full'} flex flex-col`}>
      <div className='overflow-y-auto'>
      <h2 className={`${isMobile ? 'text-2xl' : 'text-xl'} font-bold mb-6`}>
        Select Package Content
      </h2>
      {renderContentGrid()}
      
      </div>
      {renderNextButton()}
    </div>
  );
}
