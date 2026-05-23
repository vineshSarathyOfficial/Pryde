"use client";

import { motion } from "framer-motion";
import { useMobileCheck } from "../hooks/useMobileCheck";

export default function UnitToggleBtn({
  unit = "cm",
  setUnit,
}: {
  unit?: "cm" | "in";
  setUnit: (unit: "cm" | "in") => void;
}) {
  const isMobile = useMobileCheck();

  return (
    <div
      onClick={() => setUnit(unit === "cm" ? "in" : "cm")}
      className={`${isMobile ? "h-[30px] w-[100px]" : "h-12 w-35"} relative flex cursor-pointer items-center rounded-full bg-gray-200 px-1`}
    >
      <motion.div
        layout
        className={`${isMobile ? "h-[23px] w-[46%]" : "h-10 w-1/2"} absolute top-1 left-1 z-0 rounded-full bg-black`}
        animate={{ x: unit === "cm" ? 0 : "100%" }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      />
      <div
        className={`z-10 flex w-full justify-between px-3 font-semibold ${isMobile ? "text-[16px]" : ""}`}
      >
        <span
          className={`${unit === "cm" ? "text-white" : "selected"} pryde-units`}
        >
          cm
        </span>
        <span
          className={`${unit === "in" ? "text-white" : "selected"} pryde-units`}
        >
          in
        </span>
      </div>
    </div>
  );
}
