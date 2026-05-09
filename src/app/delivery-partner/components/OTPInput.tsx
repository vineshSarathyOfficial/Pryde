import React, { useEffect, useState } from "react";

const RESEND_COOLDOWN_SEC = 60;

interface OTPInputProps {
  onVerify: (otp: string) => Promise<void>;
  onResend?: () => Promise<void>;
}

const OTPInput: React.FC<OTPInputProps> = ({
  onVerify,
  onResend,
}) => {
  const [otp, setOtp] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

  const [isVerifying, setIsVerifying] =
    useState(false);

  const [isResending, setIsResending] =
    useState(false);

  const [resendCooldown, setResendCooldown] =
    useState(0);

  const [error, setError] = useState("");

  useEffect(() => {
    if (resendCooldown <= 0) return;

    const t = window.setTimeout(() => {
      setResendCooldown((c) =>
        c <= 1 ? 0 : c - 1
      );
    }, 1000);

    return () => window.clearTimeout(t);
  }, [resendCooldown]);

  const handleOtpChange = (
    index: number,
    value: string
  ) => {
    const digit = value
      .replace(/\D/g, "")
      .slice(0, 1);

    const newOtp = [...otp];

    newOtp[index] = digit;

    setOtp(newOtp);
    setError("");

    // Auto focus next
    if (digit && index < 5) {
      const nextInput = document.getElementById(
        `otp-input-${index + 1}`
      );

      if (nextInput) {
        (nextInput as HTMLInputElement).focus();
      }
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    // Backspace previous
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      const prevInput = document.getElementById(
        `otp-input-${index - 1}`
      );

      if (prevInput) {
        (prevInput as HTMLInputElement).focus();
      }
    }
  };

  const handleVerify = async () => {
    try {
      setIsVerifying(true);
      setError("");

      await onVerify(otp.join(""));

      setOtp(["", "", "", "", "", ""]);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Verification failed"
      );

      setOtp(["", "", "", "", "", ""]);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResend = async () => {
    if (
      !onResend ||
      isResending ||
      isVerifying ||
      resendCooldown > 0
    )
      return;

    try {
      setIsResending(true);
      setError("");

      await onResend();

      setResendCooldown(
        RESEND_COOLDOWN_SEC
      );

      setOtp(["", "", "", "", "", ""]);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not resend OTP"
      );
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="space-y-4 rounded-3xl border border-gray-200 bg-white p-4 shadow-sm">
      {/* Header */}
      <div className="text-center">
        <p className="text-lg font-bold text-gray-900">
          OTP Verification
        </p>

        <p className="mt-1 text-sm text-gray-500">
          Enter the 6-digit verification code
        </p>
      </div>

      {/* OTP Inputs */}
      <div className="flex items-center justify-between gap-2">
        {otp.map((digit, index) => (
          <input
            key={index}
            id={`otp-input-${index}`}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete={
              index === 0
                ? "one-time-code"
                : "off"
            }
            maxLength={1}
            value={digit}
            onKeyDown={(e) =>
              handleKeyDown(e, index)
            }
            onChange={(e) =>
              handleOtpChange(index, e.target.value)
            }
            className={`h-12 w-10 sm:h-14 sm:w-12 rounded-2xl border text-center text-lg sm:text-xl font-bold transition outline-none ${digit
                ? "border-black bg-black text-white"
                : "border-gray-200 bg-gray-50 text-black"
              } focus:border-black focus:ring-2 focus:ring-black/10`}
          />
        ))}
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-2xl border border-red-100 bg-red-50 px-3 py-2">
          <p className="text-sm font-medium text-red-600">
            {error}
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Verify */}
        <button
          disabled={
            isVerifying ||
            !otp.every((d) => d)
          }
          className={`flex-1 rounded-2xl py-3 text-base font-semibold text-white shadow-sm transition active:scale-[0.98] ${isVerifying ||
              !otp.every((d) => d)
              ? "cursor-not-allowed bg-gray-300"
              : "bg-black"
            }`}
          onClick={handleVerify}
        >
          {isVerifying
            ? "Verifying..."
            : "Continue"}
        </button>

        {/* Resend */}
        {onResend && (
          <button
            type="button"
            disabled={
              isVerifying ||
              isResending ||
              resendCooldown > 0
            }
            title={
              resendCooldown > 0
                ? `Resend available in ${resendCooldown}s`
                : "Send OTP again"
            }
            className={`rounded-2xl px-4 py-3 text-sm font-semibold transition active:scale-[0.98] ${isVerifying ||
                isResending ||
                resendCooldown > 0
                ? "cursor-not-allowed bg-gray-100 text-gray-400"
                : "bg-blue-600 text-white shadow-sm"
              }`}
            onClick={handleResend}
          >
            {isResending
              ? "..."
              : resendCooldown > 0
                ? `${resendCooldown}s`
                : "Resend"}
          </button>
        )}
      </div>
    </div>
  );
};

export default OTPInput;