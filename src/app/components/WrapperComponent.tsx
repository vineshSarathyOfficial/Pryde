'use client';
import { useMobileCheck } from '../hooks/useMobileCheck';
import React from 'react';

export default function WrapperComponent({children}: {children: React.ReactNode}) {
  const isMobile = useMobileCheck();
  return (
    <div
      className={` bg-gray-100 flex items-center justify-center  ${
        isMobile ? 'min-h-fit ' : 'min-h-screen px-4 py-6'
      }`}>
      <div
        className={`bg-white  w-full  ${
          isMobile ? 'min-h-fit pryde-mobile-screen' : 'max-w-6xl min-h-[500px] rounded-xl shadow-lg p-6'
        }`}>
        {children}
      </div>
    </div>
  );
}
