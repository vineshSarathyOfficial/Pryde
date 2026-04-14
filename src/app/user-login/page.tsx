"use client";
import { AnimatePresence } from "framer-motion";
import { motion } from "framer-motion";
import InputBlock from "../components/InputBlock";
import { Phone, User, Edit } from "lucide-react";
import React, { useState, useRef, ChangeEvent } from 'react';
import { sendOtp, verifyOtp } from '../services/otpService';
import { showNotification } from '../components/NotificationAlert';
import { useProfileStore } from '../store/useProfileStore';
import { useRouter, useSearchParams } from 'next/navigation';

export default function UserLogin() {
    const [name, setName] = useState('');
    const [mobileNumber, setMobileNumber] = useState<any>('');
    const [otp, setOtp] = useState<number[]>(new Array(6).fill(''));
    const [otpSent, setOtpSent] = useState(false);
    const [resendTimer, setResendTimer] = useState(60);
    const [canResend, setCanResend] = useState(false);
    const [disabledOtp, setDisabledOtp] = useState(false);
    const { setProfile } = useProfileStore();
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
    const router = useRouter();
    // fetch query param step
    const searchParams = useSearchParams();
    const step = searchParams.get('step');
    const home = searchParams.get('home');

    React.useEffect(() => {
        let timer: NodeJS.Timeout;
        if (otpSent && resendTimer > 0) {
            timer = setInterval(() => {
                setResendTimer((prev) => prev - 1);
            }, 1000);
        } else if (resendTimer === 0) {
            setCanResend(true);
        }
        return () => clearInterval(timer);
    }, [otpSent, resendTimer]);

    const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
        const { value } = e.target;
        if (/[0-9]/.test(value) || value === '') {
            const newOtp = [...otp];
            newOtp[index] = value === '' ? 0 : Number(value);
            setOtp(newOtp);

            if (value !== '' && index < 5) {
                inputRefs.current[index + 1]?.focus();
            }
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
        if (e.key === 'Backspace' && otp[index] === 0 && index > 0) {
            inputRefs.current[index - 1]?.focus();
        }
    };

    const handleRequestOtp = async () => {
        if (!name) {
            showNotification({ message: 'Please enter your name', type: 'error' });
            return;
        }
        if (!mobileNumber) {
            showNotification({ message: 'Please enter your mobile number', type: 'error' });
            return;
        }
        if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
            showNotification({ message: 'Please enter a valid mobile number', type: 'error' });
            return;
        }
        setDisabledOtp(true);
        await sendOtp(mobileNumber).then((res) => {
            if (res?.success) {
                showNotification({ message: 'OTP sent successfully!, Please verify', type: 'success' });
                setOtpSent(true);
                setResendTimer(60);
                setCanResend(false);
            }
        }).finally(() => {
            setDisabledOtp(false);
        })

    };

    const handleVerifyOtp = async () => {
        const fullOtp = otp.join('');
        if (fullOtp.length !== 6) {
            showNotification({ message: 'Please enter valid OTP', type: 'error' });
            return;
        }
        setDisabledOtp(true);
        await verifyOtp(mobileNumber, Number(fullOtp), name).then((res) => {
            if (res?.success) {
                showNotification({ message: 'Verification successful!, Please Proceed', type: 'success' });
                const profile = res?.data.profile;
                setProfile({ ...profile, authenticated: true });
                setDisabledOtp(false);
                if (step) {
                    router.push(`/order-details?step=${step}`);
                } else if (home) {
                    router.push('/delivery-details');
                } else {
                    router.back()
                }
            }
        }).finally(() => {
            setDisabledOtp(false);
        })
    };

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
                    <div className='overflow-y-auto'>
                        <h2 className="text-2xl font-bold mb-2 mt-4">{`Login to Pryde`}</h2>
                        <div className="space-y-4">
                            <div>
                                <InputBlock
                                    icon={<User size={20} />}
                                    type="text"
                                    placeholder="Enter your name"

                                    value={name}
                                    disabled={otpSent}
                                    readOnly={otpSent}
                                    onChange={(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setName(e.target.value)}
                                />
                            </div>
                            <div className="relative">
                                <InputBlock
                                    icon={<Phone size={20} />}
                                    type="tel"
                                    placeholder="Enter your mobile number"

                                    value={mobileNumber}
                                    disabled={otpSent}
                                    readOnly={otpSent}
                                    onChange={(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setMobileNumber(e.target.value)}
                                    maxLength={10}
                                    pattern="[0-9]{10}"
                                />
                                {otpSent && <Edit size={20} onClick={() => setOtpSent(false)} className="absolute top-1/2 right-4 transform -translate-y-1/2 cursor-pointer" />}
                            </div>
                            {otpSent && (<div>
                                <div className="flex justify-between gap-2 mt-1">
                                    {otp.map((digit, index) => (
                                        <input
                                            key={index}
                                            type="number"
                                            maxLength={1}
                                            className="w-1/6 px-4 py-2 border border-gray-300 rounded-md shadow-sm text-center text-lg font-semibold focus:ring-black focus:border-black sm:text-sm"
                                            value={digit}
                                            onChange={(e) => handleChange(e, index)}
                                            onKeyDown={(e) => handleKeyDown(e, index)}
                                            ref={(el) => { inputRefs.current[index] = el; }}
                                        />
                                    ))}
                                </div>
                                <div className="mt-4 text-center">
                                    {canResend ? (
                                        <button
                                            onClick={handleRequestOtp}
                                            className="text-black font-semibold hover:underline"
                                        >
                                            Resend OTP
                                        </button>
                                    ) : (
                                        <p className="text-gray-500">Resend OTP in {resendTimer}s</p>
                                    )}
                                </div>
                            </div>)}

                        </div>
                    </div>
                    <button onClick={() => !otpSent ? handleRequestOtp() : handleVerifyOtp()} className={`w-full mt-auto bg-black text-white py-4 rounded-lg text-lg font-semibold ${disabledOtp ? 'cursor-not-allowed opacity-50' : ''}`}>
                        {!otpSent ? "Next" : "Verify OTP"}
                    </button>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
