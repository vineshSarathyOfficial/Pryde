import React, { useState } from 'react';

interface OTPInputProps {
  onVerify: (otp: string) => Promise<void>;
  
}

const OTPInput: React.FC<OTPInputProps> = ({ onVerify }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [error, setError] = useState('');

  const handleOtpChange = (index: number, value: string) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-focus to next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      if (nextInput) {
        (nextInput as HTMLInputElement).focus();
      }
    }
  };

  const handleVerify = async () => {
    try {
      setIsVerifying(true);
      setError('');
      await onVerify(otp.join(''));
      setOtp(['', '', '', '', '', '']);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Verification failed');
      setOtp(['', '', '', '', '', '']);
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between gap-2">
        {otp.map((digit, index) => (
          <input
            key={index}
            id={`otp-input-${index}`}
            type="text"
            maxLength={1}
            value={digit}
            onChange={(e) => handleOtpChange(index, e.target.value)}
            className="w-12 h-12 text-center border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />
        ))}
      </div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button
        disabled={isVerifying || !otp.every(d => d)}
        className={`w-full bg-black text-white py-3 rounded-lg font-bold text-lg ${
          (isVerifying || !otp.every(d => d)) ? 'opacity-50 cursor-not-allowed' : ''
        }`}
        onClick={handleVerify}
      >
        {isVerifying ? 'Verifying...' : 'Continue'}
      </button>
    </div>
  );
};

export default OTPInput;