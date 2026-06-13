import React from "react";
import { useMobileCheck } from "@/app/hooks/useMobileCheck";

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
  "livestocks",
];

const RestrictedItem = ({
  inPayamentPage = false,
}: {
  inPayamentPage?: boolean;
}) => {
  const isMobile = useMobileCheck();
  return (
    <div className={`${isMobile ? "h-full p-4" : "h-full"} flex flex-col`}>
      <h2 className={`${isMobile ? "text-2xl" : "text-xl"} mb-4 font-bold text-black`}>
        Restricted Items
      </h2>
      <div className={isMobile ? "grid grid-cols-2 gap-2" : "grid grid-cols-3 gap-4"}>
        {RESTRICTED_ITEMS_TEXT.map((item, index) => (
          <div
            key={index}
            className="text-md flex h-[56px] items-center rounded-lg bg-gray-100 px-2 font-medium"
          >
            • {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestrictedItem;
