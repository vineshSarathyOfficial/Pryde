import React from 'react';
import { PackageImageComponent } from '@/app/components/PackageImageComponent';
import Flowers from '@/app/assests/restricted-item/flowers.png';
import Fruits from '@/app/assests/restricted-item/fruits.png';
import Fragile from '@/app/assests/restricted-item/fragile.png';
import GovernmentID from '@/app/assests/restricted-item/governmentid.png';
import Certificates from '@/app/assests/restricted-item/Certificates.png';
import Gold from '@/app/assests/restricted-item/gold.png';
import DemandDraft from '@/app/assests/restricted-item/demand-draft.png';
import Cheque from '@/app/assests/restricted-item/cheque.png';
import Currency from '@/app/assests/restricted-item/currency.png';
import Drinks from '@/app/assests/restricted-item/drinks.png';
import Medical from '@/app/assests/restricted-item/medicial.png';
import Gems from '@/app/assests/restricted-item/gems.png';
import Batteries from '@/app/assests/restricted-item/batteries.png';
import Firearms from '@/app/assests/restricted-item/firearms.png';
import Crackers from '@/app/assests/restricted-item/crackers.png';
import Drugs from '@/app/assests/restricted-item/drugs.png';
import Explosives from '@/app/assests/restricted-item/explosives.png';
import Flameables from '@/app/assests/restricted-item/flameables.png';
import { useMobileCheck } from '@/app/hooks/useMobileCheck';


const RESTRICTED_ITEM_IMAGES = [
    { name: "Fruits / Vegetables", path: Fruits },
    { name: "Fragile Items", path: Fragile },
    { name: "Original ID's", path: GovernmentID },
    { name: "Certificates", path: Certificates },
    { name: "Gold Jewelleries", path: Gold },
    { name: "Demand Draft", path: DemandDraft },
    { name: "Check Books", path: Cheque },
    { name: "Currency & Coins", path: Currency },
    { name: "Cigarettes & Alcohol", path: Drinks },
    { name: "Medical Supplies", path: Medical },
    { name: "Stones & Gems", path: Gems },
    { name: "Batteries", path: Batteries },
    { name: "Firearms", path: Firearms },
    { name: "Firecrackers", path: Crackers },
    { name: "Narcotics & Drugs", path: Drugs },
    { name: "Explosives", path: Explosives },
    { name: "Plants & Flowers", path: Flowers },
    { name: "Flammables", path: Flameables },
];


const RestrictedItem = () => {
    const isMobile = useMobileCheck();
  return (
    <div className={`${isMobile ? 'h-full p-4' : 'h-full'} flex flex-col`}>


     <h2 className={`${isMobile ? 'text-2xl' : 'text-xl'} font-bold mb-4`}>Restricted Items</h2>
    <div className={`${isMobile ? 'justify-between flex gap-1 flex-wrap' :'flex flex-wrap gap-4'}`}>
     
      {RESTRICTED_ITEM_IMAGES.map((item, index) => (
        <PackageImageComponent
          key={index}
          src={item.path}
          alt={item.name}
          text={item.name}
        />
      ))}
    </div>
        </div>
  );
};

export default RestrictedItem;
