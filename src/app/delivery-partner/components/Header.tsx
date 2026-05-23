import React from "react";

const Header = () => {
  return (
    <div className="mb-6 md:flex md:items-center md:justify-between">
      <h1 className="mb-4 text-2xl font-bold md:mb-0">Today's Orders</h1>
      <div className="flex justify-around md:justify-end md:space-x-4">
        <div className="w-40 rounded-lg bg-gray-200 p-4 text-center text-black">
          <p className="text-lg">Pickup</p>
          <p className="text-3xl font-bold">4</p>
        </div>
        <div className="w-40 rounded-lg bg-black p-4 text-center text-white">
          <p className="text-lg">Delivery</p>
          <p className="text-3xl font-bold">5</p>
        </div>
      </div>
    </div>
  );
};

export default Header;
