"use client";

import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import { useRouter } from "next/navigation";

export default function About() {
  const router = useRouter();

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
          className="
            flex
            h-[calc(100dvh-80px)]
            flex-col
            overflow-hidden
            bg-white
          "
        >
          {/* SCROLLABLE CONTENT */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden px-4 pt-4">
            {/* HEADER */}
            <div className="mb-8">
              <div className="mb-4 inline-flex rounded-full bg-[#F5F5F5] px-4 py-2 text-sm font-semibold text-black">
                About Pryde
              </div>

              <h1 className="text-3xl font-bold leading-tight text-black">
                Fast &
                Reliable
                <br />
                Intra-City
                Delivery
              </h1>

              <p className="mt-4 text-base leading-7 text-[#6F6F6F]">
                Pryde Delivery
                helps individuals
                and businesses
                send parcels
                quickly, safely,
                and affordably
                across the same
                city.
              </p>
            </div>

            {/* SECTION */}
            <div className="mb-8 rounded-[28px] bg-[#F7F7F7] p-5">
              <h2 className="mb-3 text-xl font-bold text-black">
                Why Choose Pryde
                Delivery?
              </h2>

              <div className="space-y-4 text-[15px] leading-7 text-[#5F5F5F]">
                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    ⚡
                  </span>

                  <p>
                    Built
                    exclusively for
                    same-city
                    deliveries
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    💰
                  </span>

                  <p>
                    Affordable &
                    transparent
                    pricing with no
                    hidden charges
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    🚚
                  </span>

                  <p>
                    Quick pickup &
                    fast drop-offs
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    📦
                  </span>

                  <p>
                    Optional courier
                    covers &
                    eco-friendly
                    packaging at
                    just ₹9
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <span className="mt-1">
                    🛡️
                  </span>

                  <p>
                    Verified &
                    trained delivery
                    partners
                  </p>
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
                  "Book your delivery through our website",
                  "Choose add-ons if needed",
                  "Pickup from your doorstep",
                  "Track parcel in real-time",
                  "Safe & timely delivery",
                ].map(
                  (
                    item,
                    index
                  ) => (
                    <div
                      key={
                        index
                      }
                      className="
                        flex
                        items-start
                        gap-4
                        rounded-2xl
                        border
                        border-gray-100
                        bg-white
                        p-4
                        shadow-sm
                      "
                    >
                      <div
                        className="
                          flex
                          h-8
                          w-8
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          bg-black
                          text-sm
                          font-bold
                          text-white
                        "
                      >
                        {index + 1}
                      </div>

                      <p className="pt-1 text-[15px] leading-6 text-[#5F5F5F]">
                        {item}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* VISION */}
            <div className="mb-8 rounded-[28px] bg-black p-5 text-white">
              <h2 className="mb-4 text-2xl font-bold">
                Our Vision
              </h2>

              <p className="text-[15px] leading-7 text-gray-300">
                To become
                India’s most
                trusted
                intra-city
                delivery partner
                through fast
                deliveries,
                transparent
                pricing, and
                exceptional
                service quality.
              </p>
            </div>

            {/* PROMISE */}
            <div className="mb-10">
              <h2 className="mb-4 text-2xl font-bold">
                Our Promise
              </h2>

              <div className="space-y-3 text-[15px] leading-7 text-[#5F5F5F]">
                <div className="rounded-2xl bg-[#F7F7F7] p-4">
                  🌟 Speed you can
                  rely on
                </div>

                <div className="rounded-2xl bg-[#F7F7F7] p-4">
                  🌟 Affordable
                  pricing without
                  compromise
                </div>

                <div className="rounded-2xl bg-[#F7F7F7] p-4">
                  🌟 Safe handling
                  of every parcel
                </div>

                <div className="rounded-2xl bg-[#F7F7F7] p-4">
                  🌟 Transparent &
                  hassle-free
                  experience
                </div>
              </div>
            </div>
          </div>

          {/* FIXED BUTTON */}
          <div className="shrink-0 border-t border-gray-100 bg-white p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
            <button
              onClick={() => {
                router.back();
              }}
              className="
                w-full
                rounded-2xl
                bg-black
                py-4
                text-lg
                font-semibold
                text-white
                transition-all
                duration-200
                active:scale-[0.98]
              "
            >
              Okay
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}