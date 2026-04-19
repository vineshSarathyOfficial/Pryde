'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { Menu, X, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import LOGO from '../assests/newLogo.png';
import LeftArrow from '../assests/left.svg';
import LogoMobile from '../assests/logoMobile.png';
import DeliveryPartnerLogo from '../assests/join-delivery-partner.svg';
import ServiceLogo from '../assests/service-logo.svg';
import { useMobileCheck } from '../hooks/useMobileCheck';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useNavbar } from '../context/NavbarContext';
import { useResetStores } from '../hooks/useResetStores';
import LoginPopup from './LoginPopup';
import { useProfileStore } from '../store/useProfileStore';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false); // State for profile menu
  const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false); // State for login popup
  const profileMenuRef = useRef<HTMLDivElement>(null); // Ref for profile menu
  const { authenticated,resetProfile,full_name,phone,role }: any = useProfileStore();
  const isMobile = useMobileCheck();
  const pathname = usePathname();
  const router = useRouter();
  const { handleBack } = useNavbar();
  const resetAllStores = useResetStores();
  const isDeliveryPartner = role === 'delivery_partner';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileMenuRef]);

  useEffect(() => {
    const allowedPaths = ['/login', '/about'];
    const isDeliveryPartnerSection = pathname.startsWith('/delivery-partner');

    if (isDeliveryPartner && !allowedPaths.includes(pathname) && !isDeliveryPartnerSection) {
      router.push('/delivery-partner');
    }
  }, [isDeliveryPartner, pathname, router]);

  const onBackClick = () => {
    if (handleBack) {
      handleBack();
    } else {
      router.back();
    }
  };

  const handleLogout = () => {
    resetProfile();
    setIsMenuOpen(false);
    localStorage.removeItem('token');
    router.push('/');
  };

  const showNavbar = () => {
    if (!isMobile && (pathname.startsWith('/delivery-details') || pathname.startsWith('/order-details') || pathname.startsWith('/track-order'))) {
      return false;
    }
    return true;
  };

  const showBackButton = () => {
    return pathname !== '/';
  };

  if (!showNavbar()) {
    return null;
  }

  return (
    <div className="relative z-50">
      <nav className="nav-class-pryde flex items-center justify-between !px-6 !py-4 backdrop-blur-sm relative z-50">
        <div className="flex items-center space-x-2">
          {isMobile ? (
            <>
              {!isDeliveryPartner && showBackButton() && (
                <button onClick={onBackClick} className="cursor-pointer text-gray-600 hover:text-black ">
                  <Image src={LeftArrow} alt="Left Arrow" height={30} />
                </button>
              )}
              <Link href={isDeliveryPartner ? '/delivery-partner' : '/'} onClick={() => !isDeliveryPartner && resetAllStores()}>
                <Image src={LogoMobile} alt="Pryde Logo" width={120} height={45} />
              </Link>
            </>
          ) : (
            <Link href="/" onClick={resetAllStores}>
              <Image src={LOGO} alt="Pryde Logo" width={200} height={60} />
            </Link>
          )}
        </div>

        <div className="hidden md:flex items-center space-x-6">
          <button className="text-white transition-all duration-300 transform hover:scale-105 shadow-lg cursor-pointer">
            <Image src={DeliveryPartnerLogo} alt="Delivery Partner Logo" width={200} height={60} />
          </button>
          <button className="bg-white/20 hover:scale-105 transition-all duration-300 cursor-pointer">
            <Image src={ServiceLogo} alt="Delivery Partner Logo" width={95} height={60} />
          </button>
          {/* User Profile Icon Button */}
          <div className="relative" ref={profileMenuRef}>
            <button
              className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors duration-200"
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            >
              <User className="w-5 h-5 text-gray-700" />
            </button>
            {isProfileMenuOpen && (
              <div className="absolute z-50 right-0 top-12 bg-white p-2 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none min-w-[160px]">
                <div className="py-1">
                 {authenticated ?
                  <>
                  <Link href="/your-orders" className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900">Your Orders</Link>
                  <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900">Logout</button>
                  </>
                  :
                  <button onClick={() => setIsLoginPopupOpen(true)} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900">Login</button>
                } 
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="w-8 h-8 text-white" /> : <Menu className="w-8 h-8 text-white" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: '0%' }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="fixed top-0 right-0 h-full w-3/4 bg-black shadow-lg pt-[80px]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className='bg-black h-[calc(100%-80px)]'>
              {/* <div className="flex justify-end p-4 bg-black">
                <button onClick={() => setIsMenuOpen(false)}>
                  <X className="w-6 h-6 text-white" />
                </button>
              </div> */}
              <div className="flex items-center mb-5  space-x-4 p-4 bg-black">
                <User className="w-8 h-8 text-white" />
                {authenticated && <div className="flex flex-col">
                <span className="text-lg font-semibold text-white">{full_name}</span>
                <span className="text-lg font-semibold text-white">{phone}</span>
                </div>}
              </div>
              <Link href="/about" onClick={() => setIsMenuOpen(false)}>
                <button className="w-full text-left text-lg px-4 py-3 text-white bg-[#564F4F] hover:bg-gray-700 mb-5 transition-colors duration-200">
                  About
                </button>
              </Link>
              {authenticated ?
                <>
                  {isDeliveryPartner ? <>
                  <Link href="/delivery-partner/earnings" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-3  text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                      Today’s earnings
                    </button>
                  </Link>
                  <Link href="/delivery-partner" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-3 text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                     Yesterday’s Orders
                    </button>
                  </Link>
                  <Link href="/delivery-partner" onClick={() => setIsMenuOpen(false)}> 
                    <button className="w-full text-left px-4 py-3 text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                      This week orders
                    </button>
                  </Link>
                  <Link href="/delivery-partner" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-3 text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                      Pending orders
                    </button>
                  </Link>
                  <Link href="/support" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-3 text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                      Support
                    </button>
                  </Link>
                  </>: <>
                   <Link href="/your-orders" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-3  text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                      Your Orders
                    </button>
                  </Link>
                  <Link href="/join-delivery-partner" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-3 text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                      Join as Delivery Partner
                    </button>
                  </Link>
                  <Link href="/business-delivery" onClick={() => setIsMenuOpen(false)}> 
                    <button className="w-full text-left px-4 py-3 text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                      Business Delivery
                    </button>
                  </Link>
                  <Link href="/support" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-3 text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                      Support
                    </button>
                  </Link> </>}
                  <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-red-500 bg-[#564F4F] text-lg hover:bg-gray-700 transition-colors duration-200">
                    Logout
                  </button>
                </>
                : <>
                   <Link href="/join-delivery-partner" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-3 text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                      Join as Delivery Partner
                    </button>
                  </Link>
                  <Link href="/business-delivery" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-3 text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                      Business Delivery
                    </button>
                  </Link>
                  <Link href="/support" onClick={() => setIsMenuOpen(false)}>
                    <button className="w-full text-left px-4 py-3 text-white bg-[#564F4F] text-lg mb-5 hover:bg-gray-700 transition-colors duration-200">
                      Support
                    </button>
                  </Link>
                <button onClick={() => {router.push('/user-login');setIsMenuOpen(false)}} className="w-full text-left text-lg px-4 py-3 text-green-500 bg-[#564F4F] hover:bg-gray-700 transition-colors duration-200">
                  Log-in
                </button>
                </>
              }
              </div>

            </motion.div>

        )}
      </AnimatePresence>

      <LoginPopup isOpen={isLoginPopupOpen} onClose={() => setIsLoginPopupOpen(false)} />
    </div>
  );
}
