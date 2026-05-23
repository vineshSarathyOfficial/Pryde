"use client";

import React, { useState, useRef, ChangeEvent } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import RiderImage from "../assests/rider.svg"; // Assuming this is the rider image
import { sendOtp, verifyOtp } from "../services/otpService";
import { showNotification } from "./NotificationAlert";
import { useProfileStore } from "../store/useProfileStore";
import InputBlock from "./InputBlock";

interface LoginPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginPopup({ isOpen, onClose }: LoginPopupProps) {
  const [name, setName] = useState("");
  const [mobileNumber, setMobileNumber] = useState<any>("");
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const { setProfile } = useProfileStore();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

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

  if (!isOpen) return null;

  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;
    if (/[0-9]/.test(value) || value === "") {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Move to next input if a digit is entered
      if (value !== "" && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleRequestOtp = async () => {
    // Logic to request OTP
    if (!name) {
      showNotification({ message: "Please enter your name", type: "error" });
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
    await sendOtp(mobileNumber);
    setOtpSent(true);
    setResendTimer(60); // Reset timer
    setCanResend(false); // Disable resend until timer runs out
  };

  const handleVerifyOtp = async () => {
    // Logic to verify OTP
    const fullOtp = otp.join("");
    await verifyOtp(mobileNumber, Number(fullOtp), name).then((res) => {
      if (res?.success) {
        showNotification({
          message: "Verification successful!, Please Proceed with the payment",
          type: "success",
        });
      }
      const profile = res?.data.profile;
      setProfile({ ...profile, authenticated: true });
      onClose();
    });
    // onClose(); // Close popup on successful login
  };

  return (
    <div className="bg-opacity-75 fixed inset-0 z-[1000] flex items-center justify-center bg-black p-4">
      <div className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-lg bg-white shadow-xl md:flex-row">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-gray-600 hover:text-gray-900"
        >
          <X className="h-6 w-6" />
        </button>

        {/* Left Section - Image */}
        <div className="hidden items-center justify-center bg-orange-500 p-8 md:flex md:w-1/2">
          <Image
            src={RiderImage}
            alt="Rider"
            width={400}
            height={400}
            className="object-contain"
          />
        </div>

        {/* Right Section - Login Form */}
        <div className="flex w-full flex-col justify-center p-8 md:w-1/2">
          <h2 className="mb-6 text-center text-3xl font-bold text-gray-900 md:text-left">
            Login to Pryde
          </h2>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="mobile"
                className="block font-medium text-gray-700"
              >
                Name
              </label>
              <InputBlock
                type="text"
                className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm"
                placeholder="Enter your name"
                value={name}
                disabled={otpSent}
                readOnly={otpSent}
                onChange={(
                  e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
                ) => setName(e.target.value)}
              />
            </div>
            <div>
              <label
                htmlFor="mobile"
                className="block font-medium text-gray-700"
              >
                Mobile Number
              </label>
              <InputBlock
                type="tel"
                className="mt-1 block w-full rounded-md border border-gray-300 px-4 py-2 shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm"
                placeholder="Enter your mobile number"
                value={mobileNumber}
                disabled={otpSent}
                readOnly={otpSent}
                onChange={(
                  e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
                ) => setMobileNumber(e.target.value)}
              />
            </div>

            {!otpSent ? (
              <button
                onClick={handleRequestOtp}
                className="w-full rounded-md bg-orange-500 px-4 py-2 font-semibold text-white transition-colors duration-200 hover:bg-orange-600"
              >
                Request OTP
              </button>
            ) : (
              <div>
                <label
                  htmlFor="otp"
                  className="block text-sm font-medium text-gray-700"
                >
                  OTP
                </label>
                <div className="mt-1 flex justify-between gap-2">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength={1}
                      className="w-1/6 rounded-md border border-gray-300 px-4 py-2 text-center text-lg font-semibold shadow-sm focus:border-orange-500 focus:ring-orange-500 sm:text-sm"
                      value={digit}
                      onChange={(e) => handleChange(e, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      ref={(el) => {
                        inputRefs.current[index] = el;
                      }}
                    />
                  ))}
                </div>
                <button
                  onClick={handleVerifyOtp}
                  className="mt-4 w-full rounded-md bg-orange-500 px-4 py-2 font-semibold text-white transition-colors duration-200 hover:bg-orange-600"
                >
                  Verify OTP
                </button>
                <div className="mt-4 text-center">
                  {canResend ? (
                    <button
                      onClick={handleRequestOtp}
                      className="font-semibold text-orange-500 hover:underline"
                    >
                      Resend OTP
                    </button>
                  ) : (
                    <p className="text-gray-500">
                      Resend OTP in {resendTimer}s
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
