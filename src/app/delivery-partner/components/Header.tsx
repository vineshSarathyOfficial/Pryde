import React from 'react';

const Header = () => {
  return (
    <div className="md:flex md:justify-between md:items-center mb-6">
      <h1 className="text-2xl font-bold mb-4 md:mb-0">Today's Orders</h1>
      <div className="flex justify-around md:justify-end md:space-x-4">
        <div className="bg-black text-white rounded-lg p-4 text-center w-40">
          <p className="text-lg">Delivery</p>
          <p className="text-3xl font-bold">5</p>
        </div>
        <div className="bg-gray-200 text-black rounded-lg p-4 text-center w-40">
          <p className="text-lg">Pickup</p>
          <p className="text-3xl font-bold">4</p>
        </div>
      </div>
    </div>
  );
};

export default Header;
