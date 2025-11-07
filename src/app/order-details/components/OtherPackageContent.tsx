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
      <div className="h-[calc(100vh-200px)] flex flex-col p-4">
        <h2 className="text-2xl font-bold mb-6">Choose Package Content</h2>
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
        <h2 className="text-2xl font-bold mb-4 mt-8">Other (Please Specify)</h2>
        <div className='flex flex-wrap gap-4 mb-8 relative'>
          {/* <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">₹</span> */}
          <input type="text" onChange={(e) => setOtherPackage(e.target.value)} value={otherPackage} placeholder='Specify package Content' className='pryde-other-input' />
        </div>

        <div className="mt-auto pt-8">
          <button
            onClick={handleNext}
            className={`w-full bg-black text-white py-3 rounded-lg text-lg font-semibold ${otherPackage ? '' : 'opacity-50 cursor-not-allowed'}`}
            disabled={!otherPackage}
          >
            Next
          </button>
        </div>
      </div>
    )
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
