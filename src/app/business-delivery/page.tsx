"use client";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import React from 'react';

export default function BusinessDelivery() {
    const slideVariants = {
        hidden: { x: '100%', opacity: 0 },
        visible: { x: 0, opacity: 1 },
        exit: { x: '-100%', opacity: 0 },
    };
    return (
        <div>
            <AnimatePresence mode="wait">
                <motion.div
                    key="sender"
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    variants={slideVariants}
                    transition={{ duration: 0.3 }}
                    className="p-4 bg-white flex flex-col h-[calc(100vh-180px)]"
                >
                    <div className='overflow-y-auto mb-6'>
                        <h2 className="text-2xl font-bold mb-2 mt-4">Join as Business Delivery</h2>
                        <div className="space-y-4">
                            <div className="bg-white rounded-lg shadow-md overflow-hidden">
                                <div className="bg-black text-white text-center py-3 text-lg font-semibold">
                                    Call
                                </div>
                                <div className="p-4 text-center">
                                    <a href="tel:+919000090000" className="text-2xl font-bold text-black">+91 90000 90000</a>
                                </div>
                            </div>

                            <div className="bg-white rounded-lg shadow-md overflow-hidden mt-4 mb-6">
                                <div className="bg-black text-white text-center py-3 text-lg font-semibold">
                                    Mail
                                </div>
                                <div className="p-4 text-center">
                                    <a href="mailto:business@pryde.co.in" className="text-2xl font-bold text-black">business@pryde.co.in</a>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
