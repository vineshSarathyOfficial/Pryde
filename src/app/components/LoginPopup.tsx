'use client';

import React, { useState, useRef, ChangeEvent } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import RiderImage from '../assests/rider.svg'; // Assuming this is the rider image
import { sendOtp, verifyOtp } from '../services/otpService';
import { showNotification } from './NotificationAlert';
import { useProfileStore } from '../store/useProfileStore';
import InputBlock from './InputBlock';

interface LoginPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LoginPopup({ isOpen, onClose }: LoginPopupProps) {
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState<any>('');
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(''));
  const [otpSent, setOtpSent] = useState(false);
  const { setProfile } = useProfileStore();
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  if (!isOpen) return null;

  const handleChange = (e: ChangeEvent<HTMLInputElement>, index: number) => {
    const { value } = e.target;
    if (/[0-9]/.test(value) || value === '') {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);

      // Move to next input if a digit is entered
      if (value !== '' && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleRequestOtp = async() => {
    // Logic to request OTP
    console.log('Requesting OTP for:', mobileNumber);
    await sendOtp(`+91${mobileNumber}`);
    setOtpSent(true);
  };

  const handleVerifyOtp = async() => {
    // Logic to verify OTP
    const fullOtp = otp.join('');
            await verifyOtp(mobileNumber, Number(fullOtp)).then((res) => {
            if (res?.success) {
                showNotification({ message: 'OTP verified successfully!', type: 'success' });
            }
            const profile = res?.data.profile;
                setProfile({...profile,authenticated:true});
                onClose();
        });
    // onClose(); // Close popup on successful login
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-[1000] p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full flex flex-col md:flex-row overflow-hidden relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 z-10"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left Section - Image */}
        <div className="hidden md:flex md:w-1/2 bg-orange-500 items-center justify-center p-8">
          <Image src={RiderImage} alt="Rider" width={400} height={400} className="object-contain" />
        </div>

        {/* Right Section - Login Form */}
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center md:text-left">Login to Pryde</h2>

          <div className="space-y-4">

            <div>
              <label htmlFor="mobile" className="block text-sm font-medium text-gray-700">
                Mobile Number
              </label>
              <InputBlock
                type="tel"
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                placeholder="Enter your mobile number"
                value={mobileNumber}
                disabled={otpSent}
                onChange={(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setMobileNumber(e.target.value)}
              />
            </div>

            {!otpSent ? (
              <button
                onClick={handleRequestOtp}
                className="w-full bg-orange-500 text-white py-2 px-4 rounded-md font-semibold hover:bg-orange-600 transition-colors duration-200"
              >
                Request OTP
              </button>
            ) : (
              <div>
                <label htmlFor="otp" className="block text-sm font-medium text-gray-700">
                  OTP
                </label>
                <div className="flex justify-between gap-2 mt-1">
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      type="text"
                      maxLength={1}
                      className="w-1/6 px-4 py-2 border border-gray-300 rounded-md shadow-sm text-center text-lg font-semibold focus:ring-orange-500 focus:border-orange-500 sm:text-sm"
                      value={digit}
                      onChange={(e) => handleChange(e, index)}
                      onKeyDown={(e) => handleKeyDown(e, index)}
                      ref={(el) => { inputRefs.current[index] = el; }}
                    />
                  ))}
                </div>
                <button
                  onClick={handleVerifyOtp}
                  className="mt-4 w-full bg-orange-500 text-white py-2 px-4 rounded-md font-semibold hover:bg-orange-600 transition-colors duration-200"
                >
                  Verify OTP
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
