import React, { useEffect, useState } from 'react';

const RESEND_COOLDOWN_SEC = 60;

interface OTPInputProps {
  onVerify: (otp: string) => Promise<void>;
  /** If set, shows “Resend OTP” under the primary button. */
  onResend?: () => Promise<void>;
}

const OTPInput: React.FC<OTPInputProps> = ({ onVerify, onResend }) => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    if (resendCooldown <= 0) return;
    const t = window.setTimeout(() => {
      setResendCooldown((c) => (c <= 1 ? 0 : c - 1));
    }, 1000);
    return () => window.clearTimeout(t);
  }, [resendCooldown]);

  const handleOtpChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(0, 1);
    const newOtp = [...otp];
    newOtp[index] = digit;
    setOtp(newOtp);
    setError('');

    // Auto-focus to next input
    if (digit && index < 5) {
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

  const handleResend = async () => {
    if (!onResend || isResending || isVerifying || resendCooldown > 0) return;
    try {
      setIsResending(true);
      setError('');
      await onResend();
      setResendCooldown(RESEND_COOLDOWN_SEC);
      setOtp(['', '', '', '', '', '']);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not resend OTP');
    } finally {
      setIsResending(false);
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
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            maxLength={1}
            value={digit}
            onChange={(e) => handleOtpChange(index, e.target.value)}
            className="w-12 h-12 text-center border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          />
        ))}
      </div>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <div className="flex gap-2 items-stretch">
        <button
          disabled={isVerifying || !otp.every(d => d)}
          className={`flex-1 min-w-0 bg-black text-white py-3 rounded-lg font-bold text-lg ${
            isVerifying || !otp.every(d => d) ? 'opacity-50 cursor-not-allowed' : ''
          }`}
          onClick={handleVerify}
        >
          {isVerifying ? 'Verifying...' : 'Continue'}
        </button>
        {onResend && (
          <button
            type="button"
            disabled={isVerifying || isResending || resendCooldown > 0}
            title={
              resendCooldown > 0
                ? `Resend available in ${resendCooldown}s`
                : 'Send a new OTP'
            }
            className={`shrink-0 px-3 sm:px-4 rounded-lg text-sm font-semibold border-2 transition-colors ${
              isVerifying || isResending || resendCooldown > 0
                ? 'border-gray-200 text-gray-400 cursor-not-allowed bg-gray-50'
                : 'border-black text-black hover:bg-gray-50'
            }`}
            onClick={handleResend}
          >
            {isResending ? '…' : resendCooldown > 0 ? `${resendCooldown}s` : 'Resend'}
          </button>
        )}
      </div>
    </div>
  );
};

export default OTPInput;