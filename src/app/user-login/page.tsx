"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Phone, User, Edit, Zap, ShieldCheck } from "lucide-react";
import React, { useState, useRef, ChangeEvent } from "react";
import Image from "next/image";
import LOGO from "../assests/newLogo.png";

import { sendOtp, verifyOtp } from "../services/otpService";

import { showNotification } from "../components/NotificationAlert";

import { useProfileStore } from "../store/useProfileStore";

import { useRouter, useSearchParams } from "next/navigation";
import { useMobileCheck } from "../hooks/useMobileCheck";

export default function UserLogin() {
  const isMobile = useMobileCheck();

  const [name, setName] = useState("");

  const [mobileNumber, setMobileNumber] = useState<any>("");

  const [otp, setOtp] = useState<number[]>(new Array(6).fill(0));

  const [otpSent, setOtpSent] = useState(false);

  const [resendTimer, setResendTimer] = useState(60);

  const [canResend, setCanResend] = useState(false);

  const [disabledOtp, setDisabledOtp] = useState(false);

  const { setProfile } = useProfileStore();

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const otpSectionRef = useRef<HTMLDivElement | null>(null);

  const router = useRouter();

  const searchParams = useSearchParams();

  const step = searchParams.get("step");

  const home = searchParams.get("home");

  // RESEND TIMER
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

  // AUTO SCROLL OTP
  React.useEffect(() => {
    if (otpSent) {
      setTimeout(() => {
        otpSectionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });

        inputRefs.current[0]?.focus();
      }, 350);
    }
  }, [otpSent]);

  // OTP CHANGE
  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;

    if (/[0-9]/.test(value) || value === "") {
      const newOtp = [...otp];

      newOtp[index] = value === "" ? 0 : Number(value);

      setOtp(newOtp);

      // NEXT INPUT
      if (value !== "" && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }

      // AUTO VERIFY
      if (newOtp.every((d) => d !== 0)) {
        setTimeout(() => {
          handleVerifyOtp(newOtp.join(""));
        }, 300);
      }
    }
  };

  // BACKSPACE
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && otp[index] === 0 && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // SEND OTP
  const handleRequestOtp = async () => {
    if (!name) {
      showNotification({
        message: "Please enter your name",
        type: "error",
      });

      return;
    }

    if (!mobileNumber) {
      showNotification({
        message: "Please enter your mobile number",
        type: "error",
      });

      return;
    }

    if (!/^[6-9]\d{9}$/.test(mobileNumber)) {
      showNotification({
        message: "Please enter a valid mobile number",
        type: "error",
      });

      return;
    }

    setDisabledOtp(true);

    await sendOtp(mobileNumber)
      .then((res) => {
        if (res?.success) {
          showNotification({
            message: "OTP sent successfully!",
            type: "success",
          });

          setOtp(new Array(6).fill(0));

          setOtpSent(true);

          setResendTimer(60);

          setCanResend(false);

          setTimeout(() => {
            inputRefs.current[0]?.focus();
          }, 300);
        }
      })
      .finally(() => {
        setDisabledOtp(false);
      });
  };

  // VERIFY OTP
  const handleVerifyOtp = async (incomingOtp?: string) => {
    const fullOtp = incomingOtp || otp.join("");

    if (fullOtp.length !== 6) {
      showNotification({
        message: "Please enter valid OTP",
        type: "error",
      });

      return;
    }

    setDisabledOtp(true);

    await verifyOtp(mobileNumber, Number(fullOtp), name)
      .then((res) => {
        if (res?.success) {
          showNotification({
            message: "Verification successful!",
            type: "success",
          });

          const profile = res?.data.profile;

          setProfile({
            ...profile,
            authenticated: true,
          });

          if (step) {
            router.push(`/order-details?step=${step}`);
          } else if (home) {
            router.push("/delivery-details");
          } else {
            router.back();
          }
        }
      })
      .finally(() => {
        setDisabledOtp(false);
      });
  };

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
      <div className="relative overflow-hidden bg-white">
        {/* BACKGROUND */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-[-120px] left-[-120px] h-[220px] w-[220px] rounded-full bg-gray-100 blur-3xl" />

          <div className="absolute right-[-120px] bottom-[-120px] h-[220px] w-[220px] rounded-full bg-gray-200/70 blur-3xl" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key="sender"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={slideVariants}
            transition={{ duration: 0.25 }}
            className={`relative z-10 flex min-h-[calc(100dvh-80px)] flex-col ${
              !isMobile ? "mx-auto w-full max-w-7xl" : ""
            }`}
          >
            {/* CONTENT */}
            <div
              className={`flex flex-1 px-5 pt-3 ${
                isMobile ? "flex-col" : "items-center justify-center py-10"
              }`}
            >
              {/* LOGIN CARD */}
              <div
                className={`rounded-[28px] border border-gray-100 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.06)] ${
                  isMobile ? "mt-4 p-4" : "w-full max-w-md p-6"
                } `}
              >
                {/* TITLE */}
                <div>
                  <h2 className="text-lg font-bold text-black">
                    Login / Signup
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Continue with mobile number
                  </p>
                </div>

                {/* NAME */}
                <div className="mt-5">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Full Name
                  </label>

                  <div className="flex h-[56px] items-center rounded-2xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-black focus-within:bg-white focus-within:shadow-md">
                    <User size={18} className="text-gray-400" />

                    <input
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      disabled={otpSent}
                      readOnly={otpSent}
                      onChange={(e) => setName(e.target.value)}
                      className="ml-3 h-full w-full bg-transparent text-[16px] font-medium text-black outline-none placeholder:text-gray-400"
                    />
                  </div>
                </div>

                {/* MOBILE */}
                <div className="mt-4">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Mobile Number
                  </label>

                  <div className="relative flex h-[56px] items-center rounded-2xl border border-gray-200 bg-gray-50 px-4 transition focus-within:border-black focus-within:bg-white focus-within:shadow-md">
                    <Phone size={18} className="text-gray-400" />

                    <span className="ml-3 text-sm font-semibold text-black">
                      +91
                    </span>

                    <input
                      type="tel"
                      placeholder="9876543210"
                      value={mobileNumber}
                      disabled={otpSent}
                      readOnly={otpSent}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      maxLength={10}
                      className="ml-2 h-full w-full bg-transparent text-[16px] font-semibold tracking-wide text-black outline-none placeholder:text-gray-400"
                    />

                    {otpSent && (
                      <button
                        type="button"
                        onClick={() => setOtpSent(false)}
                        className="rounded-full p-2 transition hover:bg-gray-100"
                      >
                        <Edit size={18} />
                      </button>
                    )}
                  </div>
                </div>

                {/* OTP */}
                {otpSent && (
                  <div
                    ref={otpSectionRef}
                    className="mt-5 rounded-[24px] bg-gray-50 p-4"
                  >
                    <div className="text-center">
                      <h3 className="mt-3 text-base font-bold text-black">
                        Verify OTP
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">Code sent to</p>

                      <p className="mt-1 text-sm font-semibold text-black">
                        +91 {mobileNumber}
                      </p>
                    </div>

                    {/* OTP BOXES */}
                    <div className="mt-5 flex items-center justify-center gap-2">
                      {otp.map((digit, index) => (
                        <input
                          key={index}
                          type="text"
                          inputMode="numeric"
                          pattern="[0-9]*"
                          maxLength={1}
                          autoComplete={index === 0 ? "one-time-code" : "off"}
                          value={digit === 0 ? "" : digit}
                          onChange={(e) => handleChange(e, index)}
                          onKeyDown={(e) => handleKeyDown(e, index)}
                          ref={(el) => {
                            inputRefs.current[index] = el;
                          }}
                          className={`rounded-2xl border-2 border-gray-200 bg-white text-center font-bold text-black shadow-sm transition-all duration-200 outline-none focus:-translate-y-1 focus:border-black focus:shadow-lg ${
                            isMobile
                              ? "h-12 w-10 text-xl"
                              : "h-14 w-12 text-2xl"
                          } `}
                        />
                      ))}
                    </div>

                    {/* RESEND */}
                    <div className="mt-4 text-center">
                      {canResend ? (
                        <button
                          onClick={handleRequestOtp}
                          className="text-sm font-semibold text-black underline underline-offset-4"
                        >
                          Resend OTP
                        </button>
                      ) : (
                        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
                          <div className="h-2 w-2 animate-pulse rounded-full bg-black" />

                          <p className="text-xs text-gray-500">
                            Resend in{" "}
                            <span className="font-semibold text-black">
                              {resendTimer}s
                            </span>
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ACTION BUTTON */}
            <div
              className={
                isMobile
                  ? "sticky bottom-0 border-t border-gray-100 bg-white/95 px-5 pt-3 pb-3 backdrop-blur"
                  : "flex justify-center pb-8"
              }
            >
              <button
                disabled={disabledOtp}
                onClick={() =>
                  !otpSent ? handleRequestOtp() : handleVerifyOtp()
                }
                className={`flex h-[56px] items-center justify-center rounded-2xl text-base font-semibold text-white shadow-lg transition active:scale-[0.98] ${
                  isMobile ? "w-full" : "w-[420px]"
                } ${
                  disabledOtp ? "cursor-not-allowed bg-gray-400" : "bg-black"
                }`}
              >
                {!otpSent ? "Continue" : "Verify OTP"}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="flex h-[calc(100vh-80px)] bg-neutral-50 overflow-hidden">
      {/* LEFT SIDE (Desktop only) */}
      <div className="relative hidden w-[45%] overflow-hidden bg-gradient-to-br from-[#F4FBF6] via-white to-[#F0FAF4] lg:flex border-r border-gray-100">
        {/* Glowing Background Shapes */}
        <div className="pointer-events-none absolute -top-24 -left-24 h-[400px] w-[400px] animate-pulse rounded-full bg-green-200/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-[400px] w-[400px] rounded-full bg-emerald-100/35 blur-3xl" />
        <div className="pointer-events-none absolute top-1/2 left-[10%] h-[300px] w-[300px] rounded-full bg-amber-100/10 blur-3xl" />

        <div className="relative z-10 flex h-full flex-col justify-center px-16 xl:px-24">
          {/* Logo at the top */}
          <div className="mb-10 animate-fade-in">
            <Image
              src={LOGO}
              alt="Pryde Logo"
              width={180}
              height={50}
              className="h-auto w-[150px] xl:w-[175px] object-contain"
              priority
            />
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-4.5 py-1.5 text-[11px] font-bold tracking-wider text-emerald-800 uppercase shadow-xs w-fit">
            <span className="flex h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
            Chennai&apos;s Most Affordable
          </div>

          <h1 className="mt-6 text-4xl xl:text-5xl font-extrabold tracking-tight text-neutral-900 leading-[1.1]">
            Door to Door
            <span className="block text-emerald-600 mt-2">Courier Delivery.</span>
          </h1>

          <p className="mt-4 max-w-[460px] text-[15px] text-neutral-500 font-semibold leading-relaxed">
            Register or log in to manage and track your courier orders.
          </p>

          {/* Clean Features Grid */}
          <div className="mt-10 space-y-4.5 max-w-[480px]">
            <div className="group flex items-start gap-4 rounded-2xl border border-neutral-100 bg-white/60 p-4 shadow-xs backdrop-blur-xs transition-all duration-300 hover:border-emerald-200 hover:bg-white hover:shadow-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shadow-inner">
                <Zap className="h-5 w-5 fill-emerald-600/10 animate-pulse" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-850">Same-Day Delivery</h3>
                <p className="mt-1 text-xs font-semibold text-neutral-450 leading-relaxed">
                  Send parcels anywhere in Chennai and get them delivered in hours.
                </p>
              </div>
            </div>

            <div className="group flex items-start gap-4 rounded-2xl border border-neutral-100 bg-white/60 p-4 shadow-xs backdrop-blur-xs transition-all duration-300 hover:border-emerald-200 hover:bg-white hover:shadow-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shadow-inner">
                <ShieldCheck className="h-5 w-5 fill-emerald-600/10" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-850">Secure Handling</h3>
                <p className="mt-1 text-xs font-semibold text-neutral-450 leading-relaxed">
                  OTP-verified pickups and drop-offs to guarantee parcel safety.
                </p>
              </div>
            </div>

            <div className="group flex items-start gap-4 rounded-2xl border border-neutral-100 bg-white/60 p-4 shadow-xs backdrop-blur-xs transition-all duration-300 hover:border-emerald-200 hover:bg-white hover:shadow-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600 shadow-inner">
                <span className="text-md font-extrabold text-amber-700">₹</span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-neutral-850">Best Rates</h3>
                <p className="mt-1 text-xs font-semibold text-neutral-450 leading-relaxed">
                  Most affordable intra-city parcel logistics built to save you costs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-1 items-center justify-center p-6 sm:p-8 bg-white relative overflow-hidden">
        {/* Ambient background blur circles */}
        <div className="pointer-events-none absolute top-[-10%] right-[-10%] h-[350px] w-[350px] rounded-full bg-green-50/80 blur-3xl" />
        <div className="pointer-events-none absolute bottom-[-10%] left-[-10%] h-[350px] w-[350px] rounded-full bg-emerald-50/50 blur-3xl" />

        <div className="w-full max-w-md rounded-[32px] border border-neutral-100 bg-white/95 p-6 sm:p-8 shadow-2xl backdrop-blur-sm z-10 transition-all hover:shadow-3xl">
          {/* Brand Icon Header */}
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 mb-6 shadow-inner animate-pulse">
            <ShieldCheck className="h-6 w-6 fill-emerald-600/10" />
          </div>

          <h2 className="text-3xl font-extrabold text-neutral-900 tracking-tight">Login / Signup</h2>
          <p className="mt-2 text-sm font-semibold text-neutral-400">Continue with your mobile number</p>

          {/* Name */}
          <div className="mt-8">
            <label className="mb-2 block text-xs font-bold text-neutral-500 uppercase tracking-wider">
              Full Name
            </label>
            <div className="flex h-14 items-center rounded-2xl border border-neutral-200 bg-neutral-50/50 px-4 transition-all duration-200 focus-within:border-black focus-within:bg-white focus-within:ring-3 focus-within:ring-black/5 shadow-xs">
              <User size={18} className="text-neutral-400" />
              <input
                value={name}
                disabled={otpSent}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="ml-3 h-full flex-1 bg-transparent text-[15px] font-semibold text-neutral-800 outline-none placeholder:text-[14px] placeholder:font-medium placeholder:text-neutral-400"
              />
            </div>
          </div>

          {/* Mobile */}
          <div className="mt-5">
            <label className="mb-2 block text-xs font-bold text-neutral-500 uppercase tracking-wider">
              Mobile Number
            </label>
            <div className="flex h-14 items-center rounded-2xl border border-neutral-200 bg-neutral-50/50 px-4 transition-all duration-200 focus-within:border-black focus-within:bg-white focus-within:ring-3 focus-within:ring-black/5 shadow-xs">
              <Phone size={18} className="text-neutral-400" />
              <span className="ml-3 text-[15px] font-bold text-neutral-800">+91</span>
              <input
                value={mobileNumber}
                disabled={otpSent}
                maxLength={10}
                onChange={(e) => setMobileNumber(e.target.value)}
                placeholder="9876543210"
                className="ml-2.5 h-full flex-1 bg-transparent text-[15px] font-bold text-neutral-800 outline-none placeholder:text-[14px] placeholder:font-medium placeholder:text-neutral-400 tracking-wide"
              />
              {otpSent && (
                <button
                  onClick={() => setOtpSent(false)}
                  className="rounded-full p-2 transition hover:bg-neutral-100"
                >
                  <Edit size={16} className="text-neutral-500" />
                </button>
              )}
            </div>
          </div>

          {/* OTP */}
          {otpSent && (
            <div className="mt-6 rounded-2xl bg-neutral-50/70 p-5 border border-neutral-100/50 animate-fade-in">
              <div className="text-center">
                <p className="text-sm font-bold text-neutral-800">Enter OTP sent to</p>
                <p className="text-xs font-semibold text-neutral-400 mt-1">+91 {mobileNumber}</p>
              </div>

              <div className="mt-5 flex justify-center gap-2.5">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    type="text"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={1}
                    autoComplete={index === 0 ? "one-time-code" : "off"}
                    value={digit === 0 ? "" : digit}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    className="rounded-xl border border-neutral-200 bg-white text-center font-bold text-neutral-800 shadow-xs transition-all duration-200 outline-none focus:border-black focus:ring-3 focus:ring-black/5 focus:-translate-y-0.5 h-12 w-10 text-xl"
                  />
                ))}
              </div>

              <div className="mt-4 text-center">
                {canResend ? (
                  <button
                    onClick={handleRequestOtp}
                    className="text-xs font-bold text-neutral-900 underline underline-offset-4 hover:text-emerald-600 transition-colors"
                  >
                    Resend OTP
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-2 bg-white px-3.5 py-1.5 rounded-full border border-neutral-100 shadow-xs">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <p className="text-[11px] font-semibold text-neutral-400">
                      Resend in <span className="font-bold text-neutral-800">{resendTimer}s</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          <button
            disabled={disabledOtp}
            onClick={() => (!otpSent ? handleRequestOtp() : handleVerifyOtp())}
            className={`mt-6 h-14 w-full rounded-2xl font-bold text-white shadow-md transition-all active:scale-[0.98] ${
              disabledOtp
                ? "cursor-not-allowed bg-neutral-300 shadow-none text-neutral-400"
                : "bg-neutral-900 hover:bg-black hover:shadow-lg"
            }`}
          >
            {otpSent ? "Verify OTP" : "Continue"}
          </button>
        </div>
      </div>
    </div>
  );
}
