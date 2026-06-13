"use client";

import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { useRouter } from "next/navigation";
import { useMobileCheck } from "../hooks/useMobileCheck";

export default function About() {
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
              {/* HEADER */}
              <div className="mb-8">
                <div className="mb-4 inline-flex rounded-full bg-[#F5F5F5] px-4 py-2 text-sm font-semibold text-black">
                  About Pryde
                </div>

                <h1 className="text-3xl leading-tight font-bold text-black">
                  Fast & Reliable
                  <br />
                  Intra-City Delivery
                </h1>

                <p className="mt-4 text-base leading-7 text-[#6F6F6F]">
                  Pryde Delivery helps individuals and businesses send parcels
                  quickly, safely, and affordably across the same city.
                </p>
              </div>

              {/* SECTION */}
              <div className="mb-8 rounded-[28px] bg-[#F7F7F7] p-5">
                <h2 className="mb-3 text-xl font-bold text-black">
                  Why Choose Pryde Delivery?
                </h2>

                <div className="space-y-4 text-[15px] leading-7 text-[#5F5F5F]">
                  <div className="flex items-start gap-3">
                    <span className="mt-1">⚡</span>
                    <p>Built exclusively for same-city deliveries</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-1">💰</span>
                    <p>Affordable & transparent pricing with no hidden charges</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-1">🚚</span>
                    <p>Quick pickup & fast drop-offs</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-1">📦</span>
                    <p>
                      Optional courier covers & eco-friendly packing start's at
                      just ₹9
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-1">🛡️</span>
                    <p>Verified & trained delivery partners</p>
                  </div>
                </div>
              </div>

              {/* HOW IT WORKS */}
              <div className="mb-8">
                <h2 className="mb-5 text-2xl font-bold text-black">
                  How It Works
                </h2>

                <div className="space-y-4">
                  {[
                    "Book before 3pm for same-day pickup & delivery",
                    "Add premium option for high-value packages",
                    "Schedule your pickup date according to your convenience",
                    "Track parcel",
                    "Safe & timely delivery",
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
                        {index + 1}
                      </div>

                      <p className="pt-1 text-[15px] leading-6 text-[#5F5F5F]">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* VISION */}
              <div className="mb-8 rounded-[28px] bg-black p-5 text-white">
                <h2 className="mb-4 text-2xl font-bold">Our Vision</h2>

                <p className="text-[15px] leading-7 text-gray-300">
                  To become India’s most trusted intra-city delivery partner
                  through fast deliveries, transparent pricing, and exceptional
                  service quality.
                </p>
              </div>

              {/* PROMISE */}
              <div className="mb-10">
                <h2 className="mb-4 text-2xl font-bold">Our Promise</h2>

                <div className="space-y-3 text-[15px] leading-7 text-[#5F5F5F]">
                  <div className="rounded-2xl bg-[#F7F7F7] p-4">
                    🌟 Speed you can rely on
                  </div>

                  <div className="rounded-2xl bg-[#F7F7F7] p-4">
                    🌟 Affordable pricing without compromise
                  </div>

                  <div className="rounded-2xl bg-[#F7F7F7] p-4">
                    🌟 Safe handling of every parcel
                  </div>

                  <div className="rounded-2xl bg-[#F7F7F7] p-4">
                    🌟 Transparent & hassle-free experience
                  </div>
                </div>
              </div>
              <div className="mb-8 rounded-[28px] bg-black p-5 text-white">
                <h2 className="mb-4 text-2xl font-bold">Registered Office</h2>

                <p className="text-[15px] leading-7 text-gray-300">
                  <span className="font-bold text-white">
                    F2L LOGISTICS PRIVATE LIMITED
                  </span>{" "}
                  <br />
                  Registered Address : No.45/3, 4th Cros St, Sasthiri Colony,
                  Tiruneermalai, Kanchipuram, Tambaram, Tamil Nadu, India, 600044.{" "}
                  <br /> <br />
                  CIN : U53200TN2025PTC184381
                </p>
              </div>
            </div>

            {/* FIXED BUTTON */}
            <div className="shrink-0 border-t border-gray-100 bg-white p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
              <button
                onClick={() => {
                  router.back();
                }}
                className="w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white transition-all duration-200 active:scale-[0.98]"
              >
                Okay
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // DESKTOP: Clean, full-screen elegant reader without WrapperComponent
  const desktopTOC = [
    { title: "Why Choose Us", id: "why-choose" },
    { title: "How It Works", id: "how-it-works" },
    { title: "Our Vision", id: "our-vision" },
    { title: "Our Promise", id: "our-promise" },
    { title: "Registered Office", id: "registered-office" },
  ];

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-gray-900 selection:bg-black selection:text-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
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
            About Pryde Delivery
          </span>
        </div>
      </header>

      {/* Main Two-Column Doc View */}
      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-4">
          
          {/* LEFT SIDEBAR: Sticky Document Info & TOC */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-24 lg:flex lg:flex-col lg:gap-8">
              
              {/* Info Block */}
              <div>
                <span className="inline-flex items-center rounded-full bg-black px-2.5 py-0.5 text-xs font-semibold text-white">
                  About Pryde
                </span>
                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-black">
                  Intra-City
                  <br />
                  Delivery
                </h1>
                <p className="mt-2 text-sm text-gray-500">
                  Reliable & Affordable
                </p>
              </div>

              {/* Table of Contents */}
              <div className="hidden lg:block">
                <p className="mb-3 text-[11px] font-bold tracking-wider text-gray-400 uppercase">
                  Navigation
                </p>
                <nav className="flex flex-col gap-1 pr-2">
                  {desktopTOC.map((sec) => (
                    <button
                      key={sec.id}
                      onClick={() => {
                        const el = document.getElementById(sec.id);
                        if (el) {
                          el.scrollIntoView({ behavior: "smooth", block: "center" });
                        }
                      }}
                      className="block w-full truncate rounded-lg px-2 py-1.5 text-left text-xs font-semibold text-gray-500 transition-colors hover:bg-gray-100/50 hover:text-black"
                    >
                      {sec.title}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Back Button */}
              <div className="hidden lg:block">
                <button
                  onClick={() => router.back()}
                  className="w-full rounded-2xl bg-black px-6 py-4 text-sm font-bold text-white shadow-lg shadow-black/10 transition-all hover:bg-gray-800 hover:shadow-black/20 active:scale-[0.98]"
                >
                  Go Back
                </button>
              </div>

            </div>
          </aside>

          {/* RIGHT CONTENT PANE */}
          <section className="lg:col-span-3">
            
            {/* Header / Intro Card */}
            <div className="mb-8 rounded-3xl border border-gray-100 bg-white p-8 shadow-sm">
              <p className="text-justify text-base leading-7 text-gray-600">
                Pryde Delivery helps individuals and businesses send parcels
                quickly, safely, and affordably across the same city.
              </p>
            </div>

            <div className="space-y-6">
              
              {/* WHY CHOOSE US */}
              <div
                id="why-choose"
                className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm"
              >
                <h2 className="mb-4 text-xl font-bold text-black">
                  Why Choose Pryde Delivery?
                </h2>

                <div className="space-y-4 text-[15px] leading-7 text-gray-600">
                  <div className="flex items-start gap-3">
                    <span className="text-lg">⚡</span>
                    <p>Built exclusively for same-city deliveries</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-lg">💰</span>
                    <p>Affordable & transparent pricing with no hidden charges</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-lg">🚚</span>
                    <p>Quick pickup & fast drop-offs</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-lg">📦</span>
                    <p>
                      Optional courier covers & eco-friendly packing start's at
                      just ₹9
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="text-lg">🛡️</span>
                    <p>Verified & trained delivery partners</p>
                  </div>
                </div>
              </div>

              {/* HOW IT WORKS */}
              <div
                id="how-it-works"
                className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm"
              >
                <h2 className="mb-6 text-xl font-bold text-black">
                  How It Works
                </h2>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {[
                    "Book before 3pm for same-day pickup & delivery",
                    "Add premium option for high-value packages",
                    "Schedule your pickup date according to your convenience",
                    "Track parcel",
                    "Safe & timely delivery",
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-4"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-sm font-bold text-white">
                        {index + 1}
                      </div>

                      <p className="pt-1 text-[14px] leading-6 text-gray-600">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* VISION */}
              <div
                id="our-vision"
                className="rounded-3xl border border-neutral-800 bg-black p-8 text-white shadow-xl"
              >
                <h2 className="mb-4 text-xl font-bold text-white">Our Vision</h2>

                <p className="text-justify text-[15px] leading-7 text-neutral-300">
                  To become India’s most trusted intra-city delivery partner
                  through fast deliveries, transparent pricing, and exceptional
                  service quality.
                </p>
              </div>

              {/* PROMISE */}
              <div
                id="our-promise"
                className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm"
              >
                <h2 className="mb-4 text-xl font-bold text-black">Our Promise</h2>

                <div className="grid grid-cols-1 gap-4 text-[14px] font-semibold text-gray-700 md:grid-cols-2">
                  <div className="flex items-center gap-2 rounded-2xl bg-[#F7F7F7] p-4">
                    <span>🌟</span> Speed you can rely on
                  </div>

                  <div className="flex items-center gap-2 rounded-2xl bg-[#F7F7F7] p-4">
                    <span>🌟</span> Affordable pricing without compromise
                  </div>

                  <div className="flex items-center gap-2 rounded-2xl bg-[#F7F7F7] p-4">
                    <span>🌟</span> Safe handling of every parcel
                  </div>

                  <div className="flex items-center gap-2 rounded-2xl bg-[#F7F7F7] p-4">
                    <span>🌟</span> Transparent & hassle-free experience
                  </div>
                </div>
              </div>

              {/* REGISTERED OFFICE */}
              <div
                id="registered-office"
                className="rounded-3xl border border-neutral-800 bg-black p-8 text-white shadow-xl"
              >
                <h2 className="mb-4 text-xl font-bold text-white">Registered Office</h2>

                <p className="text-[15px] leading-7 text-neutral-300">
                  <span className="font-bold text-white">
                    F2L LOGISTICS PRIVATE LIMITED
                  </span>{" "}
                  <br />
                  Registered Address : No.45/3, 4th Cros St, Sasthiri Colony,
                  Tiruneermalai, Kanchipuram, Tambaram, Tamil Nadu, India, 600044.{" "}
                  <br /> <br />
                  CIN : U53200TN2025PTC184381
                </p>
              </div>

            </div>

            {/* Back button for Tablet/Mobile but shown on desktop footer just in case */}
            <div className="mt-8 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:hidden">
              <button
                onClick={() => router.back()}
                className="w-full rounded-xl bg-black py-4 text-center text-sm font-bold text-white"
              >
                Go Back
              </button>
            </div>

          </section>

        </div>
      </main>
    </div>
  );
}
