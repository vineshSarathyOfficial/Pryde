"use client";

import { AnimatePresence, motion } from "framer-motion";
import React from "react";
import {
    Mail,
    Phone,
    Bike,
} from "lucide-react";

export default function JoinDeliveryPartner() {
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
                        {/* HERO */}
                        <div className="mb-8 text-center">
                            <div
                                className="
                  mx-auto
                  mb-5
                  flex
                  h-20
                  w-20
                  items-center
                  justify-center
                  rounded-full
                  bg-black
                "
                            >
                                <Bike
                                    className="text-white"
                                    size={38}
                                />
                            </div>

                            <h1 className="text-3xl font-bold leading-tight text-black">
                                Join as Delivery
                                Partner
                            </h1>

                            {/* <p className="mt-4 text-base leading-7 text-[#6F6F6F]">
                                Earn with flexible
                                working hours and
                                become part of
                                Pryde’s growing
                                delivery network.
                            </p> */}
                        </div>

                        {/* BENEFITS */}
                        {/* <div className="mb-8 rounded-[28px] bg-[#F7F7F7] p-5">
                            <h2 className="mb-4 text-xl font-bold">
                                Why Join Pryde?
                            </h2>

                            <div className="space-y-4 text-[15px] leading-7 text-[#5F5F5F]">
                                <div className="flex items-start gap-3">
                                    <span className="mt-1">
                                        💰
                                    </span>

                                    <p>
                                        Weekly earning
                                        opportunities
                                    </p>
                                </div>

                                <div className="flex items-start gap-3">
                                    <span className="mt-1">
                                        ⏰
                                    </span>

                                    <p>
                                        Flexible working
                                        hours
                                    </p>
                                </div>

                                <div className="flex items-start gap-3">
                                    <span className="mt-1">
                                        🚀
                                    </span>

                                    <p>
                                        Fast-growing
                                        intra-city
                                        delivery platform
                                    </p>
                                </div>

                                <div className="flex items-start gap-3">
                                    <span className="mt-1">
                                        🤝
                                    </span>

                                    <p>
                                        Friendly support
                                        and onboarding
                                    </p>
                                </div>
                            </div>
                        </div> */}

                        {/* CONTACT OPTIONS */}
                        <div className="space-y-4 pb-8">
                            {/* CALL */}
                            <a
                                href="tel:+919000090000"
                                className="
                  flex
                  items-center
                  gap-4
                  rounded-[28px]
                  border
                  border-gray-200
                  bg-white
                  p-5
                  shadow-sm
                  transition-all
                  duration-200
                  active:scale-[0.98]
                "
                            >
                                <div
                                    className="
                    flex
                    h-14
                    w-14
                    shrink-0
                    items-center
                    justify-center
                    rounded-2xl
                    bg-black
                  "
                                >
                                    <Phone
                                        className="text-white"
                                        size={24}
                                    />
                                </div>

                                <div className="flex-1">
                                    <p className="text-sm font-medium text-gray-500">
                                        Call Us
                                    </p>

                                    <h3 className="mt-1 text-lg font-bold text-black">
                                        +91 90000
                                        90000
                                    </h3>
                                </div>
                            </a>

                            {/* EMAIL */}
                            <a
                                href="mailto:partner@pryde.co.in"
                                className="
                  flex
                  items-center
                  gap-4
                  rounded-[28px]
                  border
                  border-gray-200
                  bg-white
                  p-5
                  shadow-sm
                  transition-all
                  duration-200
                  active:scale-[0.98]
                "
                            >
                                <div
                                    className="
                    flex
                    h-14
                    w-14
                    shrink-0
                    items-center
                    justify-center
                    rounded-2xl
                    bg-black
                  "
                                >
                                    <Mail
                                        className="text-white"
                                        size={24}
                                    />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium text-gray-500">
                                        Mail Us
                                    </p>

                                    <h3 className="mt-1 truncate text-lg font-bold text-black">
                                        partner@pryde.co.in
                                    </h3>
                                </div>
                            </a>
                        </div>
                    </div>

                    {/* FIXED FOOTER */}
                    <div className="shrink-0 border-t border-gray-100 bg-white p-4 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
                        <div className="text-center text-sm text-gray-500">
                            Pryde Delivery
                            Partner Program
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}