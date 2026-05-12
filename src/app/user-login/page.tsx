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
                    className="flex min-h-[calc(100dvh-80px)] flex-col bg-white p-4"
                >
                    <div className='flex-1 overflow-y-auto pb-4'>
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
                            {otpSent && (
  <div className="mt-6">
    {/* TOP */}
    {/* <div className="mb-5 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-3xl bg-black text-xl text-white shadow-sm">
        🔐
      </div>

      <h3 className="mt-4 text-xl font-bold text-black">
        Verify OTP
      </h3>

      <p className="mt-1 text-sm text-gray-500">
        Enter the 6-digit code
        sent to
      </p>

      <p className="mt-1 text-sm font-semibold text-black">
        +91 {mobileNumber}
      </p>
    </div> */}

    {/* OTP INPUTS */}
    <div className="flex items-center justify-center gap-2 sm:gap-3">
      {otp.map((digit, index) => (
        <input
          key={index}
          type="text"
          inputMode="numeric"
          pattern="[0-9]*"
          maxLength={1}
          className="
            h-14
            w-12
            rounded-2xl
            border
            border-gray-200
            bg-gray-50
            text-center
            text-xl
            font-bold
            text-black
            outline-none
            transition-all
            duration-200
            focus:scale-105
            focus:border-black
            focus:bg-white
            focus:shadow-lg
            sm:h-16
            sm:w-14
          "
          value={
            digit === 0
              ? ""
              : digit
          }
          onChange={(e) =>
            handleChange(e, index)
          }
          onKeyDown={(e) =>
            handleKeyDown(e, index)
          }
          ref={(el) => {
            inputRefs.current[index] =
              el;
          }}
        />
      ))}
    </div>

    {/* RESEND */}
    <div className="mt-5 text-center">
      {canResend ? (
        <button
          onClick={
            handleRequestOtp
          }
          className="text-sm font-semibold text-black underline underline-offset-4 transition hover:opacity-70"
        >
          Resend OTP
        </button>
      ) : (
        <p className="text-sm text-gray-400">
          Resend OTP in{" "}
          <span className="font-semibold text-black">
            {resendTimer}s
          </span>
        </p>
      )}
    </div>
  </div>
)}

                        </div>
                    </div>
                    <div className="sticky bottom-0 bg-white pt-3">
                    <button onClick={() => !otpSent ? handleRequestOtp() : handleVerifyOtp()} className={`w-full rounded-2xl bg-black py-4 text-lg font-semibold text-white shadow-lg transition active:scale-[0.98]${disabledOtp ? 'cursor-not-allowed opacity-50' : ''}`}>
                        {!otpSent ? "Next" : "Verify OTP"}
                    </button>
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
