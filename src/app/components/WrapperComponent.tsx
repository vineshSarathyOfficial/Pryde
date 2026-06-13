"use client";
import { useMobileCheck } from "../hooks/useMobileCheck";
import React from "react";

export default function WrapperComponent({
  children,
}: {
  children: React.ReactNode;
}) {
  const isMobile = useMobileCheck();
  return (
    <div
      className={`flex items-center justify-center bg-gray-100 ${
        isMobile ? "min-h-fit" : "min-h-screen px-4 py-6"
      }`}
    >
      <div
        className={`w-full bg-white ${
          isMobile
            ? "pryde-mobile-screen min-h-fit"
            : "min-h-[550px] max-w-6xl rounded-xl p-6 shadow-lg"
        }`}
      >
        {children}
      </div>
    </div>
  );
}
