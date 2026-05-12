"use client";

import Image from "next/image";
import DesktopConstruction from "../assests/desktopConstruction.jpg";
import { useMobileCheck } from "../hooks/useMobileCheck";
import { useProfileStore } from "../store/useProfileStore";
import { usePathname } from "next/navigation";

type DesktopGuardProps = {
  children: React.ReactNode;
};

export default function DesktopGuard({ children }: DesktopGuardProps) {
  const isMobile = useMobileCheck();
  const {  role } = useProfileStore();
  const pathname = usePathname();
const allowedPaths = [
  "/login",
  "/delivery-partner",
  "/admin",
];

const isAllowedPath = allowedPaths.some(
  (path) => pathname.startsWith(path)
);

if (isAllowedPath) {
  return <>{children}</>;
}
  if (role === 'admin') {
    return <>{children}</>;
  }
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
