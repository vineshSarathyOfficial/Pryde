"use client";

import Image from "next/image";
import expressTruck from "../assests/expressTruck.png";

const PageLoader = () => {
  return (
    <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-white">
      <div className="loader-container">
        <Image
          src={expressTruck}
          alt="Loading Truck"
          className="truck-loader"
          width={100}
          height={100}
        />
      </div>
    </div>
  );
};

export default PageLoader;
