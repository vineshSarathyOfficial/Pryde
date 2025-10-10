'use client';

import { motion } from 'framer-motion';
import { useMobileCheck } from '../hooks/useMobileCheck';

export default function UnitToggleBtn({ unit = 'cm', setUnit }: { unit?: 'cm' | 'in', setUnit: (unit: 'cm' | 'in') => void }) {
  const isMobile = useMobileCheck();

  return (
    <div
      onClick={() => setUnit(unit === 'cm' ? 'in' : 'cm')}
      className={`${isMobile ? 'w-[100px] h-[30px]' : 'w-35 h-12'} bg-gray-200 rounded-full flex items-center px-1 cursor-pointer relative`}
    >
      <motion.div
        layout
        className={`${isMobile ? ' w-[46%] h-[23px]' : 'w-1/2 h-10'} absolute top-1 left-1 rounded-full bg-black z-0`}
        animate={{ x: unit === 'cm' ? 0 : '100%' }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      />
      <div className={`flex w-full justify-between z-10 px-3 font-semibold ${isMobile ? 'text-[16px]' : ''}`}>
        <span className={`${unit === 'cm'? 'text-white' : 'selected'} pryde-units`}>cm</span>
        <span className={`${unit === 'in'? 'text-white' : 'selected'} pryde-units`}>in</span>
      </div>
    </div>
  );
}
