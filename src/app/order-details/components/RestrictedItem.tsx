import React from 'react';
import { useMobileCheck } from '@/app/hooks/useMobileCheck';


const RESTRICTED_ITEMS_TEXT = [
    "Fragile Items",
    "Meat / Fruits / Vegetabels",
    "Cigarettes & Alcohol",
    "Stones & Gems",
    "Narcotics & Drugs",
    "Explosives",
    "Lottery Tickets",
    "Plants & Flowers",
    "Flammables",
    "Gold & Jewellery",
    "Batteries",
    "Firearms",
    "Pornographic Materials",
    "Human Body Parts",
    "Pets & Animals",
    "Radioactive Materials",
    "Illegal Items",
    "livestocks"

];


const RestrictedItem = ({inPayamentPage = false}: {inPayamentPage?: boolean}) => {
    const isMobile = useMobileCheck();
  return (
    <div className={`${isMobile ? 'h-full p-4' : 'h-full'} flex flex-col`}>


     <h2 className={`${isMobile ? 'text-2xl' : 'text-xl'} font-bold mb-4`}>Restricted Items</h2>
    <div className="grid grid-cols-2 gap-4">
     
      {RESTRICTED_ITEMS_TEXT.map((item, index) => (
        <div key={index} className="bg-gray-100 h-[56px] rounded-lg flex items-center px-2 text-md font-medium">
          • {item}
        </div>
      ))}
    </div>
        </div>
  );
};

export default RestrictedItem;
