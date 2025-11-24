'use client';

import Image from 'next/image';
import expressTruck from '../assests/expressTruck.png';

const PageLoader = () => {
  return (
    <div className="fixed inset-0 bg-white bg-opacity-50 flex items-center justify-center z-50">
      <div className="loader-container">
        <Image src={expressTruck} alt="Loading Truck" className="truck-loader" width={100} height={100} />
      </div>
    </div>
  );
};

export default PageLoader;
