"use client";

import { useLoader } from "../hooks/useLoader";

const Loader = () => {
  const loading = useLoader();

  if (!loading) return null;

  return (
    <div className="bg-opacity-50 fixed inset-0 z-50 flex items-center justify-center bg-black">
      <div className="h-32 w-32 animate-spin rounded-full border-t-2 border-b-2 border-white"></div>
    </div>
  );
};

export default Loader;
