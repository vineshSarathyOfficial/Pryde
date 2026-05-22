import { ReactElement } from "react";

export default function InputBlock({
  isInput = true,
  icon,
  placeholder,
  required = false,
  type = "text",
  value,
  onChange,
  readOnly = false,
  className = "",
  maxLength,
  pattern,
  disabled = false,
  children = null,
}: {
  isInput?: boolean;
  icon?: React.ReactNode;
  placeholder: string;
  required?: boolean;
  type?: string;
  value?: string;
  onChange?: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => void;
  readOnly?: boolean;
  className?: string;
  maxLength?: number;
  pattern?: string;
  disabled?: boolean;
  children?: ReactElement | null;
}) {
  return (
    <div
      className={`
        ${
          isInput
            ? "min-h-[64px]"
            : "min-h-[120px] items-start pt-4"
        }

        flex
        w-full
        items-center

        rounded-[24px]

        bg-[#F5F5F5]

        px-4

        transition-all
        duration-200

        focus-within:bg-white
        focus-within:shadow-md

        ${className}
      `}
    >
      {/* ICON */}
      {icon && (
        <div
          className="
            mr-3

            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center

            rounded-full

            bg-white

            shadow-sm
          "
        >
          <div className="text-gray-700">
            {icon}
          </div>
        </div>
      )}

      {/* INPUT / TEXTAREA */}
      <div className="flex flex-1 items-center">

        {isInput ? (
          <input
            type={type}
            placeholder={placeholder}
            className="
              w-full

              bg-transparent

              text-[16px]
              font-medium
              text-black

              outline-none

              placeholder:font-normal
              placeholder:text-gray-400
            "
            required={required}
            value={value}
            onChange={onChange}
            readOnly={readOnly}
            maxLength={
              maxLength || undefined
            }
            pattern={pattern}
            disabled={disabled}
          />
        ) : (
          <textarea
            placeholder={placeholder}
            className="
              min-h-[90px]
              w-full
              resize-none

              bg-transparent

              text-[16px]
              font-medium
              leading-6
              text-black

              outline-none

              placeholder:font-normal
              placeholder:text-gray-400
            "
            required={required}
            value={value}
            onChange={onChange}
            readOnly={readOnly}
            disabled={disabled}
          />
        )}

        {/* REQUIRED */}
        {required && (
          <span className="ml-1 text-base font-semibold text-red-500">
            *
          </span>
        )}

        {/* EXTRA */}
        {children}
      </div>
    </div>
  );
}