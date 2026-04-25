"use client";

import Image from "next/image";
import DesktopConstruction from "../assests/desktopConstruction.jpg";
import { useMobileCheck } from "../hooks/useMobileCheck";

type DesktopGuardProps = {
  children: React.ReactNode;
};

export default function DesktopGuard({ children }: DesktopGuardProps) {
  const isMobile = useMobileCheck();

  if (!isMobile) {
    return (
      <main className="relative h-screen w-screen overflow-hidden">
        <Image
          src={DesktopConstruction}
          alt="Desktop version under construction"
          fill
          className="object-contain"
          priority
        />
      </main>
    );
  }

  return <>{children}</>;
}
