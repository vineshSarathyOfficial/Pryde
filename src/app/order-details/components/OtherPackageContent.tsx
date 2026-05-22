'use client';

import { useState } from 'react';
import { PackageImageComponent } from '../../components/PackageImageComponent';
import { useMobileCheck } from '../../hooks/useMobileCheck';

export default function OtherPackageContent({ onNext, selectedContent, setSelectedContent }: { 
  onNext: () => void; 
  selectedContent: {
    src: string;
    alt: string;
    text: string;
  }; 
  setSelectedContent: (selectedContent: {
    src: string;
    alt: string;
    text: string;
  }) => void; 
}) {
  const [otherPackage, setOtherPackage] = useState('');
  const isMobile = useMobileCheck();
// console.log(selectedContent)
const handleNext = () =>{
  setSelectedContent({...selectedContent,text:otherPackage})
  // console.log(selectedContent)
  onNext()
}
if (isMobile) {
  return (
    <div className="flex h-[calc(100dvh-80px)] flex-col overflow-hidden p-4">

      {/* ONLY THIS SCROLLS */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden">

        <h2 className="mb-6 text-2xl font-bold">
          Choose Package Content
        </h2>

        <div className="flex flex-wrap gap-4">
          <PackageImageComponent
            key={selectedContent?.alt}
            src={selectedContent?.src}
            alt={selectedContent?.alt}
            text={selectedContent?.text}
            selectedPackage={selectedContent}
            onClick={() =>
              setSelectedContent(
                selectedContent
              )
            }
          />
        </div>

        <h2 className="mb-4 mt-8 text-2xl font-bold">
          Other (Please Specify)
        </h2>

        {/* INPUT */}
        <div className="relative mb-8">

          <input
            type="text"
            onChange={(e) =>
              setOtherPackage(
                e.target.value
              )
            }
            value={otherPackage}
            placeholder="Specify package Content"
            className="
              h-[58px]
              w-full

              rounded-2xl

              border
              border-gray-200

              bg-[#F7F7F7]

              px-4

              text-[16px]
              font-medium
              text-black

              outline-none

              transition-all
              duration-200

              placeholder:text-gray-400

              focus:border-black
              focus:bg-white
              focus:shadow-lg
            "
          />
        </div>
      </div>

      {/* FIXED BUTTON */}
      <div className="shrink-0 border-t border-gray-100 bg-white pt-3 pb-2">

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

            shadow-lg

            transition

            active:scale-[0.98]

            ${
              otherPackage
                ? ""
                : `
                  cursor-not-allowed
                `
            }
          `}
          disabled={!otherPackage}
        >
          Next
        </button>
      </div>
    </div>
  );
}

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-xl font-semibold mb-4">Choose Package Content</h2>
      <div className="flex flex-wrap gap-4">
        <PackageImageComponent
          key={selectedContent?.alt}
          src={selectedContent?.src}
          alt={selectedContent?.alt}
          text={selectedContent?.text}
          selectedPackage={selectedContent}
          onClick={() => setSelectedContent(selectedContent)}
        />
      </div>
      <h2 className="text-xl font-semibold mb-4 mt-4">Other (Please Specify)</h2>
      <div className='flex flex-wrap gap-4 mb-8 relative'>
        {/* <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span> */}
        <input type="text" onChange={(e) => setOtherPackage(e.target.value)} value={otherPackage} placeholder='Specify package Content' className='pryde-other-input' />
      </div>


      <div className="flex justify-end mt-auto pt-8 ">
        <button
          onClick={handleNext}
          className={`pryde-next-btn bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800 ${otherPackage ? '' : 'hidden'}`}
        >
          Next
        </button>
      </div>
    </div>
  );
};
