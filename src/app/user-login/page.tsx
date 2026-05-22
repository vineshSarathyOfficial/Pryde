"use client";

import { AnimatePresence, motion } from "framer-motion";
import InputBlock from "../components/InputBlock";
import { Phone, User, Edit } from "lucide-react";
import React, {
  useState,
  useRef,
  ChangeEvent,
} from "react";

import {
  sendOtp,
  verifyOtp,
} from "../services/otpService";

import { showNotification } from "../components/NotificationAlert";

import { useProfileStore } from "../store/useProfileStore";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

export default function UserLogin() {
  const [name, setName] =
    useState("");

  const [
    mobileNumber,
    setMobileNumber,
  ] = useState<any>("");

  const [otp, setOtp] =
    useState<number[]>(
      new Array(6).fill(0)
    );

  const [otpSent, setOtpSent] =
    useState(false);

  const [
    resendTimer,
    setResendTimer,
  ] = useState(60);

  const [canResend, setCanResend] =
    useState(false);

  const [disabledOtp, setDisabledOtp] =
    useState(false);

  const { setProfile } =
    useProfileStore();

  const inputRefs = useRef<
    (HTMLInputElement | null)[]
  >([]);

  const otpSectionRef =
    useRef<HTMLDivElement | null>(
      null
    );

  const router = useRouter();

  const searchParams =
    useSearchParams();

  const step =
    searchParams.get("step");

  const home =
    searchParams.get("home");

  // RESEND TIMER
  React.useEffect(() => {
    let timer: NodeJS.Timeout;

    if (
      otpSent &&
      resendTimer > 0
    ) {
      timer = setInterval(() => {
        setResendTimer(
          (prev) => prev - 1
        );
      }, 1000);
    } else if (
      resendTimer === 0
    ) {
      setCanResend(true);
    }

    return () =>
      clearInterval(timer);
  }, [otpSent, resendTimer]);

  // AUTO SCROLL OTP
  React.useEffect(() => {
    if (otpSent) {
      setTimeout(() => {
        otpSectionRef.current?.scrollIntoView(
          {
            behavior: "smooth",
            block: "center",
          }
        );

        inputRefs.current[0]?.focus();
      }, 350);
    }
  }, [otpSent]);

  // OTP CHANGE
  const handleChange = (
    e: ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const { value } = e.target;

    if (
      /[0-9]/.test(value) ||
      value === ""
    ) {
      const newOtp = [...otp];

      newOtp[index] =
        value === ""
          ? 0
          : Number(value);

      setOtp(newOtp);

      // NEXT INPUT
      if (
        value !== "" &&
        index < 5
      ) {
        inputRefs.current[
          index + 1
        ]?.focus();
      }

      // AUTO VERIFY
      if (
        newOtp.every(
          (d) => d !== 0
        )
      ) {
        setTimeout(() => {
          handleVerifyOtp(
            newOtp.join("")
          );
        }, 300);
      }
    }
  };

  // BACKSPACE
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (
      e.key ===
        "Backspace" &&
      otp[index] === 0 &&
      index > 0
    ) {
      inputRefs.current[
        index - 1
      ]?.focus();
    }
  };

  // SEND OTP
  const handleRequestOtp =
    async () => {
      if (!name) {
        showNotification({
          message:
            "Please enter your name",
          type: "error",
        });

        return;
      }

      if (!mobileNumber) {
        showNotification({
          message:
            "Please enter your mobile number",
          type: "error",
        });

        return;
      }

      if (
        !/^[6-9]\d{9}$/.test(
          mobileNumber
        )
      ) {
        showNotification({
          message:
            "Please enter a valid mobile number",
          type: "error",
        });

        return;
      }

      setDisabledOtp(true);

      await sendOtp(
        mobileNumber
      )
        .then((res) => {
          if (res?.success) {
            showNotification({
              message:
                "OTP sent successfully!",
              type: "success",
            });

            setOtp(
              new Array(6).fill(0)
            );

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
  const handleVerifyOtp =
    async (
      incomingOtp?: string
    ) => {
      const fullOtp =
        incomingOtp ||
        otp.join("");

      if (
        fullOtp.length !== 6
      ) {
        showNotification({
          message:
            "Please enter valid OTP",
          type: "error",
        });

        return;
      }

      setDisabledOtp(true);

      await verifyOtp(
        mobileNumber,
        Number(fullOtp),
        name
      )
        .then((res) => {
          if (res?.success) {
            showNotification({
              message:
                "Verification successful!",
              type: "success",
            });

            const profile =
              res?.data.profile;

            setProfile({
              ...profile,
              authenticated: true,
            });

            if (step) {
              router.push(
                `/order-details?step=${step}`
              );
            } else if (
              home
            ) {
              router.push(
                "/delivery-details"
              );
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

return (
  <div className="relative overflow-hidden bg-white">
    {/* BACKGROUND */}
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute left-[-120px] top-[-120px] h-[220px] w-[220px] rounded-full bg-gray-100 blur-3xl" />

      <div className="absolute bottom-[-120px] right-[-120px] h-[220px] w-[220px] rounded-full bg-gray-200/70 blur-3xl" />
    </div>

    <AnimatePresence mode="wait">
      <motion.div
        key="sender"
        initial="hidden"
        animate="visible"
        exit="exit"
        variants={slideVariants}
        transition={{ duration: 0.25 }}
        className="relative z-10 flex min-h-[calc(100dvh-80px)] flex-col"
      >
        {/* CONTENT */}
        <div className="flex flex-1 flex-col px-5 pt-3">
          {/* TOP */}

          {/* LOGIN CARD */}
          <div className="mt-4 rounded-[28px] border border-gray-100 bg-white p-4 shadow-[0_10px_40px_rgba(0,0,0,0.06)]">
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
                <User
                  size={18}
                  className="text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  disabled={otpSent}
                  readOnly={otpSent}
                  onChange={(e) =>
                    setName(
                      e.target.value
                    )
                  }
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
                <Phone
                  size={18}
                  className="text-gray-400"
                />

                <span className="ml-3 text-sm font-semibold text-black">
                  +91
                </span>

                <input
                  type="tel"
                  placeholder="9876543210"
                  value={mobileNumber}
                  disabled={otpSent}
                  readOnly={otpSent}
                  onChange={(e) =>
                    setMobileNumber(
                      e.target.value
                    )
                  }
                  maxLength={10}
                  className="ml-2 h-full w-full bg-transparent text-[16px] font-semibold tracking-wide text-black outline-none placeholder:text-gray-400"
                />

                {otpSent && (
                  <button
                    type="button"
                    onClick={() =>
                      setOtpSent(false)
                    }
                    className="rounded-full p-2 transition hover:bg-gray-100"
                  >
                    <Edit
                      size={18}
                    />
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
                {/* OTP HEADER */}
                <div className="text-center">

                  <h3 className="mt-3 text-base font-bold text-black">
                    Verify OTP
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Code sent to
                  </p>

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
                      autoComplete={
                        index === 0
                          ? "one-time-code"
                          : "off"
                      }
                      className="
                        h-12
                        w-10
                        rounded-2xl
                        border-2
                        border-gray-200
                        bg-white
                        text-center
                        text-xl
                        font-bold
                        text-black
                        shadow-sm
                        outline-none
                        transition-all
                        duration-200
                        focus:-translate-y-1
                        focus:border-black
                        focus:shadow-lg
                      "
                      value={
                        digit === 0
                          ? ""
                          : digit
                      }
                      onChange={(e) =>
                        handleChange(
                          e,
                          index
                        )
                      }
                      onKeyDown={(e) =>
                        handleKeyDown(
                          e,
                          index
                        )
                      }
                      ref={(el) => {
                        inputRefs.current[index] =
                          el;
                      }}
                    />
                  ))}
                </div>

                {/* RESEND */}
                <div className="mt-4 text-center">
                  {canResend ? (
                    <button
                      onClick={
                        handleRequestOtp
                      }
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

        {/* FIXED BUTTON */}
        <div className="sticky bottom-0 border-t border-gray-100 bg-white/95 px-5 pb-3 pt-3 backdrop-blur">
          <button
            disabled={disabledOtp}
            onClick={() =>
              !otpSent
                ? handleRequestOtp()
                : handleVerifyOtp()
            }
            className={`flex h-[56px] w-full items-center justify-center rounded-2xl text-base font-semibold text-white shadow-lg transition active:scale-[0.98] ${
              disabledOtp
                ? "cursor-not-allowed bg-gray-400"
                : "bg-black"
            }`}
          >
            {!otpSent
              ? "Continue"
              : "Verify OTP"}
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  </div>
);;;
}