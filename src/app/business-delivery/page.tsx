"use client";

import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { Building2, Phone, Mail, Briefcase } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMobileCheck } from "../hooks/useMobileCheck";

export default function BusinessDelivery() {
  const router = useRouter();
  const isMobile = useMobileCheck();

  const slideVariants = {
    hidden: {
      x: "100%",
      opacity: 0,
    },

    visible: {
      x: 0,
      opacity: 1,
    },

    exit: {
      x: "-100%",
      opacity: 0,
    },
  };

  if (isMobile) {
    return (
      <div className="bg-white">
        <AnimatePresence mode="wait">
          <motion.div
            key="sender"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={slideVariants}
            transition={{
              duration: 0.3,
            }}
            className="flex h-[calc(100dvh-80px)] flex-col overflow-hidden bg-white"
          >
            {/* SCROLLABLE CONTENT */}
            <div className="flex-1 overflow-x-hidden overflow-y-auto px-4 pt-4">
              {/* HERO */}
              <div className="mb-8 text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-black">
                  <Building2 className="text-white" size={38} />
                </div>

                <h1 className="text-3xl leading-tight font-bold text-black">
                  Business Delivery Solutions
                </h1>

                <p className="mt-4 text-base leading-7 text-[#6F6F6F]">
                  Reliable and scalable delivery solutions for businesses,
                  retailers, and enterprises across the city.
                </p>
              </div>

              {/* CONTACT OPTIONS */}
              <div className="space-y-4 pb-8">
                {/* CALL */}
                <a
                  href="tel:+919000090000"
                  className="flex items-center gap-4 rounded-[28px] border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 active:scale-[0.98]"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-black">
                    <Phone className="text-white" size={24} />
                  </div>

                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-500">Call Us</p>

                    <h3 className="mt-1 text-lg font-bold text-black">
                      +91 90000 90000
                    </h3>
                  </div>
                </a>

                {/* EMAIL */}
                <a
                  href="mailto:business@pryde.co.in"
                  className="flex items-center gap-4 rounded-[28px] border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 active:scale-[0.98]"
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-black">
                    <Mail className="text-white" size={24} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-500">Mail Us</p>

                    <h3 className="mt-1 truncate text-lg font-bold text-black">
                      business@pryde.co.in
                    </h3>
                  </div>
                </a>
              </div>
            </div>

            {/* FIXED FOOTER */}
            <div className="shrink-0 border-t border-gray-100 bg-white p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
                <Briefcase size={16} />

                <span>Pryde Business Delivery Program</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // DESKTOP VIEW
  return (
    <div className="min-h-screen bg-[#F9FAFB] text-gray-900 selection:bg-black selection:text-white flex flex-col justify-center">
      {/* Top Navbar */}
      <header className="w-full border-b border-gray-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <button
            onClick={() => router.back()}
            className="group flex items-center gap-2 text-sm font-semibold text-gray-500 transition-colors hover:text-black"
          >
            <svg
              className="h-4 w-4 transition-transform group-hover:-translate-x-0.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </button>
          
          <span className="text-sm font-semibold text-gray-400">
            Business Partner Program
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16 lg:px-8 flex items-center">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-5 w-full">
          {/* Left Column: Hero/Info */}
          <div className="lg:col-span-2 flex flex-col justify-between h-full py-2">
            <div>
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-black shadow-lg">
                <Building2 className="text-white" size={38} />
              </div>

              <span className="inline-flex items-center rounded-full bg-black px-2.5 py-0.5 text-xs font-semibold text-white">
                Enterprise Solutions
              </span>
              
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-black leading-tight">
                Business
                <br />
                Delivery Solutions
              </h1>
              
              <p className="mt-4 text-base leading-7 text-gray-500 text-justify">
                Reliable and scalable delivery solutions for businesses, retailers, and enterprises across the city. Partner with Pryde for bulk parcel services, dedicated support, and automated tracking.
              </p>
            </div>

            <div className="hidden lg:block mt-8">
              <button
                onClick={() => router.back()}
                className="w-full rounded-2xl bg-black py-4 px-6 text-sm font-bold text-white shadow-lg shadow-black/10 transition-all hover:bg-gray-800 hover:shadow-black/20 active:scale-[0.98]"
              >
                Go Back
              </button>
            </div>
          </div>

          {/* Right Column: Contact Cards */}
          <div className="lg:col-span-3 flex flex-col justify-center space-y-6">
            <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
              <h2 className="text-lg font-bold text-black mb-2">Get in touch</h2>
              <p className="text-sm text-gray-500">Reach out to our corporate business team through the channels below to discuss custom delivery partnerships.</p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {/* CALL */}
              <a
                href="tel:+919000090000"
                className="group flex items-center gap-5 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-black/10"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-black text-white group-hover:scale-105 transition-transform duration-300">
                  <Phone size={28} />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Call Us</p>
                  <h3 className="mt-1 text-xl font-extrabold text-black group-hover:text-neutral-800">
                    +91 90000 90000
                  </h3>
                </div>
              </a>

              {/* EMAIL */}
              <a
                href="mailto:business@pryde.co.in"
                className="group flex items-center gap-5 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-md hover:border-black/10"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-black text-white group-hover:scale-105 transition-transform duration-300">
                  <Mail size={28} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">Mail Us</p>
                  <h3 className="mt-1 text-xl font-extrabold text-black group-hover:text-neutral-800 truncate">
                    business@pryde.co.in
                  </h3>
                </div>
              </a>
            </div>

            {/* Mobile/Tablet Back Button */}
            <div className="lg:hidden mt-4">
              <button
                onClick={() => router.back()}
                className="w-full rounded-2xl bg-black py-4 text-center text-sm font-bold text-white"
              >
                Go Back
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
