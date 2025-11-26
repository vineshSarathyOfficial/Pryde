"use client";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import InputBlock from "../components/InputBlock";
import { Phone, User, Edit } from "lucide-react";
import React, { useState, useRef, ChangeEvent } from 'react';
import { sendOtp, verifyOtp } from '../services/otpService';
import { showNotification } from '../components/NotificationAlert';
import { useProfileStore } from '../store/useProfileStore';
import { useRouter } from 'next/navigation';

export default function About() {

    const router = useRouter();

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
                        <h2 className="text-2xl font-bold mb-2 mt-4">About Pryde Delivery</h2>
                        <div className="space-y-4">
                            <p>Pryde Delivery is a fast, affordable, and reliable intra-city parcel delivery platform built to help individuals and businesses send & receive parcels across the same city with ease. Whether you’re delivering products to customers, sending a package to a friend, or managing daily logistics for your business, Pryde Delivery ensures quick, safe, and cost-effective movement of your parcels within city limits.</p>
                        </div>
                        <h4 className="text-md font-bold mt-4">Our mission is simple:</h4>
                        <p>To make intra-city deliveries smoother, faster, and more affordable for everyone.</p>
                        <hr className="my-6 border-t border-gray-300" />
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold mb-2 mt-6">Why Choose Pryde Delivery?</h2>
                            <p>
                                •	Intra-city focused: Built exclusively for same-city deliveries <br />
                                •	Affordable & transparent: No hidden charges <br />
                                •	Reliable speed: Quick pickup and fast drop-offs <br />
                                •	Optional safe packaging: Courier covers & eco-friendly paper bags for just ₹9 <br />
                                •	Professional partners: Own verified and trained delivery executives <br />
                                •	Easy booking: Simple website booking for everyone
                            </p>
                            <hr className="my-6 border-t border-gray-300" />
                        </div>
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold mb-2 mt-6">How Pryde Delivery Works</h2>
                            <p>
                                1.	Book your delivery through our website <br />
                                2.	Choose add-ons like courier covers or eco-friendly bags if needed <br />
                                3.	We pick up & deliver the parcel from your doorstep <br />
                                4.	Track your parcel as it moves across your city <br />
                                5.	Receive safe and timely delivery
                            </p>
                            <p className="mt-4">
                                Our tech makes it easy for anyone — from small businesses to individuals — to send parcels quickly within the city.
                            </p>
                            <hr className="my-6 border-t border-gray-300" />
                        </div>
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold mb-2 mt-6">Our Vision</h2>
                            <p>
                                To become the india's most trusted intra-city delivery partner by providing:
                                <br />
                                •	Lightning-fast intra-city deliveries <br />
                                •	Transparent pricing without hidden charges <br />
                                •	High-quality service for individuals and businesses <br />
                                •	A supportive ecosystem for delivery partners through training and benefits <br />
                            </p>
                            <hr className="my-6 border-t border-gray-300" />
                        </div>
                        <div className="space-y-4 mb-6">
                            <h2 className="text-2xl font-bold mb-2 mt-6">Our Promise</h2>
                            <p>
                                At Pryde Delivery, we promise: <br />
                                🌟 Speed you can rely on <br />
                                🌟 Affordability without compromise <br />
                                🌟 Safe handling of every parcel<br />
                                🌟 A transparent and hassle-free experience<br /> <br />

                                Pryde Delivery is here to transform the way your city sends and receives parcels — with reliability, responsibility, and pride.
                            </p>
                        </div>
                    </div>

                    <button onClick={()=>{router.back()}} className="w-full mt-auto bg-black text-white py-4 rounded-lg text-lg font-semibold">
                        okay
                    </button>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
