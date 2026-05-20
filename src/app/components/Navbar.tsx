"use client";

import React, {
  useState,
  useRef,
  useEffect,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
  Menu,
  X,
  User,
  ChevronRight,
  Package,
  Headphones,
  Briefcase,
  Bike,
  LogOut,
} from "lucide-react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import LOGO from "../assests/newLogo.png";
import LeftArrow from "../assests/left.svg";
import LogoMobile from "../assests/logoMobile.png";

import { useMobileCheck } from "../hooks/useMobileCheck";
import {
  usePathname,
  useRouter,
} from "next/navigation";

import { useNavbar } from "../context/NavbarContext";
import { useResetStores } from "../hooks/useResetStores";

import LoginPopup from "./LoginPopup";

import { useProfileStore } from "../store/useProfileStore";
import { showNotification } from "./NotificationAlert";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] =
    useState(false);

  const [
    isProfileMenuOpen,
    setIsProfileMenuOpen,
  ] = useState(false);

  const [
    isLoginPopupOpen,
    setIsLoginPopupOpen,
  ] = useState(false);

  const profileMenuRef =
    useRef<HTMLDivElement>(null);

  const {
    authenticated,
    resetProfile,
    full_name,
    phone,
    role,
  }: any = useProfileStore();

  const isMobile =
    useMobileCheck();

  const pathname =
    usePathname();

  const router = useRouter();

  const { handleBack } =
    useNavbar();

  const resetAllStores =
    useResetStores();

  const isDeliveryPartner =
    role ===
    "delivery_partner";

  useEffect(() => {
    const handleClickOutside = (
      event: MouseEvent
    ) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(
          event.target as Node
        )
      ) {
        setIsProfileMenuOpen(
          false
        );
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  useEffect(() => {
    const allowedPaths = [
      "/login",
      "/about",
    ];

    const isDeliveryPartnerSection =
      pathname.startsWith(
        "/delivery-partner"
      );

    if (
      isDeliveryPartner &&
      !allowedPaths.includes(
        pathname
      ) &&
      !isDeliveryPartnerSection
    ) {
      router.push(
        "/delivery-partner"
      );
    }
  }, [
    isDeliveryPartner,
    pathname,
    router,
  ]);

  const onBackClick = () => {
    if (handleBack) {
      handleBack();
    } else {
      router.back();
    }
  };

const handleLogout = () => {
  // Close menu instantly
  setIsMenuOpen(false);

  // Clear auth data
  resetProfile();

  localStorage.removeItem("token");

  // Show success toast
  showNotification({
    message: "Logged out successfully",
    type: "success",
  });

  // Small delay for better UX
  setTimeout(() => {
    router.push("/");
  }, 500);
};

  const showNavbar = () => {
    if (
      !isMobile &&
      (pathname.startsWith(
        "/delivery-details"
      ) ||
        pathname.startsWith(
          "/order-details"
        ) ||
        pathname.startsWith(
          "/track-order"
        ))
    ) {
      return false;
    }

    return true;
  };

  const showBackButton = () => {
    return pathname !== "/";
  };

  if (!showNavbar()) {
    return null;
  }

  if (role === "admin") {
    return null;
  }

  return (
    <div className="relative z-50">
      {/* NAVBAR */}
      <nav
        className="
          sticky
          top-0
          z-50
          flex
          h-[80px]
          items-center
          justify-between
          border-b
          border-gray-100
          bg-black
          px-4
          backdrop-blur-xl
        "
      >
        {/* LEFT */}
        <div className="flex items-center gap-2">
          {isMobile ? (
            <>
              {!isDeliveryPartner &&
                showBackButton() && (
                  <button
                    onClick={
                      onBackClick
                    }
                    className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-full
                      bg-[#F5F5F5]
                      transition-all
                      duration-200
                      active:scale-95
                    "
                  >
                    <Image
                      src={
                        LeftArrow
                      }
                      alt="back"
                      height={
                        24
                      }
                    />
                  </button>
                )}

              <Link
                href={
                  isDeliveryPartner
                    ? "/delivery-partner"
                    : "/"
                }
                onClick={() =>
                  !isDeliveryPartner &&
                  resetAllStores()
                }
              >
                <Image
                  src={
                    LogoMobile
                  }
                  alt="logo"
                  width={120}
                  height={45}
                />
              </Link>
            </>
          ) : (
            <Link
              href="/"
              onClick={
                resetAllStores
              }
            >
              <Image
                src={LOGO}
                alt="logo"
                width={180}
                height={50}
              />
            </Link>
          )}
        </div>

        {/* DESKTOP */}
        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/join-delivery-partner"
            className="
              rounded-full
              bg-black
              px-5
              py-3
              text-sm
              font-semibold
              text-white
              transition-all
              duration-200
              hover:scale-105
            "
          >
            Join as Partner
          </Link>

          <Link
            href="/business-delivery"
            className="
              rounded-full
              border
              border-gray-200
              bg-white
              px-5
              py-3
              text-sm
              font-semibold
              text-black
              transition-all
              duration-200
              hover:bg-[#F7F7F7]
            "
          >
            Business Delivery
          </Link>

          {/* PROFILE */}
          <div
            className="relative"
            ref={
              profileMenuRef
            }
          >
            <button
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                bg-[#F5F5F5]
                transition-all
                duration-200
                hover:bg-[#EBEBEB]
              "
              onClick={() =>
                setIsProfileMenuOpen(
                  !isProfileMenuOpen
                )
              }
            >
              <User className="h-5 w-5 text-black" />
            </button>

            {isProfileMenuOpen && (
              <div
                className="
                  absolute
                  right-0
                  top-14
                  z-50
                  min-w-[220px]
                  rounded-3xl
                  border
                  border-gray-100
                  bg-white
                  p-2
                  shadow-2xl
                "
              >
                {authenticated ? (
                  <>
                    <Link
                      href="/your-orders"
                      className="
                        flex
                        items-center
                        justify-between
                        rounded-2xl
                        px-4
                        py-3
                        text-sm
                        font-semibold
                        text-black
                        transition-all
                        duration-200
                        hover:bg-[#F7F7F7]
                      "
                    >
                      Your Orders

                      <ChevronRight className="h-4 w-4" />
                    </Link>

                    <button
                      onClick={
                        handleLogout
                      }
                      className="
                        flex
                        w-full
                        items-center
                        justify-between
                        rounded-2xl
                        px-4
                        py-3
                        text-sm
                        font-semibold
                        text-red-500
                        transition-all
                        duration-200
                        hover:bg-red-50
                        active:scale-[0.97]
                      "
                    >
                      Logout

                      <LogOut className="h-4 w-4" />
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() =>
                      setIsLoginPopupOpen(
                        true
                      )
                    }
                    className="
                      flex
                      w-full
                      items-center
                      justify-between
                      rounded-2xl
                      px-4
                      py-3
                      text-sm
                      font-semibold
                      text-black
                      transition-all
                      duration-200
                      hover:bg-[#F7F7F7]
                    "
                  >
                    Login

                    <ChevronRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="
            md:hidden
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            bg-[#F5F5F5]
            transition-all
            duration-200
            active:scale-95
          "
          onClick={() =>
            setIsMenuOpen(
              !isMenuOpen
            )
          }
        >
          <Menu className="h-6 w-6 text-black" />
        </button>
      </nav>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* OVERLAY */}
            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              exit={{
                opacity: 0,
              }}
              className="
                fixed
                inset-0
                z-40
                bg-black/40
                backdrop-blur-sm
              "
              onClick={() =>
                setIsMenuOpen(
                  false
                )
              }
            />

            {/* DRAWER */}
            <motion.div
              initial={{
                x: "100%",
              }}
              animate={{
                x: 0,
              }}
              exit={{
                x: "100%",
              }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              className="
                fixed
                right-0
                top-0
                z-50
                flex
                h-[100dvh]
                w-[85%]
                max-w-[360px]
                flex-col
                overflow-hidden
                rounded-l-[32px]
                bg-white
                shadow-2xl
              "
            >
              {/* CLOSE BUTTON */}
              <button
                onClick={() =>
                  setIsMenuOpen(
                    false
                  )
                }
                className="
                  absolute
                  right-4
                  top-4
                  z-50
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-full
                  bg-[#F5F5F5]
                  transition-all
                  duration-200
                  active:scale-95
                "
              >
                <X className="h-6 w-6 text-black" />
              </button>

              {/* HEADER */}
              <div className="border-b border-gray-100 px-5 pb-5 pt-8">
                <div className="flex items-center gap-4">
                  <div
                    className="
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-full
                      bg-black
                    "
                  >
                    <User className="h-7 w-7 text-white" />
                  </div>

                  <div className="min-w-0 flex-1">
                    {authenticated ? (
                      <>
                        <h2 className="truncate text-lg font-bold text-black">
                          {
                            full_name
                          }
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                          {phone}
                        </p>
                      </>
                    ) : (
                      <>
                        <h2 className="text-lg font-bold text-black">
                          Welcome
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                          Login to
                          continue
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* MENU */}
              <div className="flex-1 space-y-3 overflow-y-auto p-4">
                <Link
                  href="/about"
                  onClick={() =>
                    setIsMenuOpen(
                      false
                    )
                  }
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    bg-[#F7F7F7]
                    px-4
                    py-4
                    text-[16px]
                    font-semibold
                    text-black
                  "
                >
                  <Package className="h-5 w-5" />
                  About
                </Link>

                <Link
                  href="/join-delivery-partner"
                  onClick={() =>
                    setIsMenuOpen(
                      false
                    )
                  }
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    bg-[#F7F7F7]
                    px-4
                    py-4
                    text-[16px]
                    font-semibold
                    text-black
                  "
                >
                  <Bike className="h-5 w-5" />
                  Join as Delivery
                  Partner
                </Link>

                <Link
                  href="/business-delivery"
                  onClick={() =>
                    setIsMenuOpen(
                      false
                    )
                  }
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    bg-[#F7F7F7]
                    px-4
                    py-4
                    text-[16px]
                    font-semibold
                    text-black
                  "
                >
                  <Briefcase className="h-5 w-5" />
                  Business
                  Delivery
                </Link>

                <Link
                  href="/support"
                  onClick={() =>
                    setIsMenuOpen(
                      false
                    )
                  }
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    bg-[#F7F7F7]
                    px-4
                    py-4
                    text-[16px]
                    font-semibold
                    text-black
                  "
                >
                  <Headphones className="h-5 w-5" />
                  Support
                </Link>

                {authenticated ? (
                  <>
                    <Link
                      href="/your-orders"
                      onClick={() =>
                        setIsMenuOpen(
                          false
                        )
                      }
                      className="
                        flex
                        items-center
                        gap-3
                        rounded-2xl
                        bg-[#F7F7F7]
                        px-4
                        py-4
                        text-[16px]
                        font-semibold
                        text-black
                      "
                    >
                      📦 Your Orders
                    </Link>

                    <button
                      onClick={
                        handleLogout
                      }
                      className="
                        flex
                        w-full
                        items-center
                        gap-3
                        rounded-2xl
                        bg-red-50
                        px-4
                        py-4
                        text-[16px]
                        font-semibold
                        text-red-500
                        transition-all
                        duration-200
                        active:scale-[0.98]
                      "
                    >
                      <LogOut className="h-5 w-5" />
                      Logout
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => {
                      router.push(
                        "/user-login"
                      );

                      setIsMenuOpen(
                        false
                      );
                    }}
                    className="
                      flex
                      w-full
                      items-center
                      justify-center
                      rounded-2xl
                      bg-black
                      px-4
                      py-4
                      text-[16px]
                      font-semibold
                      text-white
                    "
                  >
                    Login
                  </button>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* LOGIN POPUP */}
      <LoginPopup
        isOpen={
          isLoginPopupOpen
        }
        onClose={() =>
          setIsLoginPopupOpen(
            false
          )
        }
      />
    </div>
  );
}