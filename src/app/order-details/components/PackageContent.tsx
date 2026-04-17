'use client';

import { PackageImageComponent } from '../../components/PackageImageComponent';
import Books from '../../assests/package-contnet/books.png';
import Clothes from '../../assests/package-contnet/clothes.png';
import Consumables from '../../assests/package-contnet/consumaables.png';
import Electronics from '../../assests/package-contnet/electronics.png';
import Premium from '../../assests/package-contnet/premium.png';
import HouseHolds from '../../assests/package-contnet/house-hold.png';
import Sports from '../../assests/package-contnet/sports.png';
import Others from '../../assests/package-type/others.svg';
import Gift from '../../assests/package-contnet/GiftsToys.png';
import Plastic from '../../assests/package-contnet/PlasticProducts.png';
import Medicines from '../../assests/package-contnet/Medicines.png';
import Electrical from '../../assests/package-contnet/ElectricalItems.png';
import Paints from '../../assests/package-contnet/PaintsNonHazardous.png';
import Hardwares from '../../assests/package-contnet/HardwaresMachines.png';
import FMCG from '../../assests/package-contnet/FMCGProducts.png';
import { useMobileCheck } from '../../hooks/useMobileCheck';
import { showNotification } from '@/app/components/NotificationAlert';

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
    { src: Premium, alt: 'Premium', text: 'Premium Package' },
    { src: Gift, alt: 'gift', text: 'Gifts & Toys' },
    { src: Clothes, alt: 'Clothes', text: 'Clothes & Personal Items' },
    { src: HouseHolds, alt: 'HouseHolds', text: 'Household Items' },
    { src: Sports, alt: 'Sports', text: 'Sports Equipment' },
    { src: Consumables, alt: 'Consumables', text: 'Consumables' },
    { src: Electronics, alt: 'Electronics', text: 'Electronics' },
    { src: Electrical, alt: 'Electrical', text: 'Electrical Items' },
    { src: Paints, alt: 'Paints', text: 'Paints & Non Hazardous' },
    { src: Hardwares, alt: 'Hardwares', text: 'Hardwares & Machines' },
    { src: FMCG, alt: 'FMCG', text: 'FMCG Products' },
    { src: Medicines, alt: 'Medicines', text: 'Medicines' },
    { src: Plastic, alt: 'Plastic', text: 'Plastic Products' },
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
          infoIcon={item.alt === 'Premium'}
        />
      ))}
    </div>
  );

  const renderNextButton = () => (
    <div className={`${isMobile ? 'mt-auto pt-8' : 'flex justify-end mt-auto pt-8'}`}>
      <button
        onClick={()=>{
          if(!Boolean(selectedContent.alt)){
            showNotification({
              message: 'Please select a package content',
              type: 'error',
            })
            return;
          }
          onNext()
        }}
        className={`${
          isMobile
            ? `w-full ${selectedContent.alt === 'Premium' ? 'bg-[#F8A023]' : 'bg-black'}  text-white py-3 rounded-lg text-lg font-semibold ${selectedContent ? '' : 'hidden'}`
            : `pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${selectedContent ? '' : 'hidden'}`
        } `}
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
