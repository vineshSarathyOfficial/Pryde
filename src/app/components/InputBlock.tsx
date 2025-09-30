import { ReactElement } from "react";

export default function InputBlock({
    isInput = true,
    icon,
    placeholder,
    required = false,
    type = 'text',
    value,
    onChange,
    readOnly = false, // New prop
    className = '', // New prop for additional classes
    maxLength, // Destructure maxLength prop
    pattern, // Destructure pattern prop
    disabled = false, // New prop
    children = null
}: {
    isInput?: boolean;
    icon?: React.ReactNode;
    placeholder: string;
    required?: boolean;
    type?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    readOnly?: boolean; // New prop type
    className?: string; // New prop type
    maxLength?: number; // Add maxLength prop type
    pattern?: string; // Add pattern prop type
    disabled?: boolean; // New prop type
    children?:ReactElement | null
}) {
    return (
        <div className={`${isInput ? 'input-class-pryde' : 'input-class-pryde-textarea'} flex items-center bg-gray-100 rounded-md px-4 py-3 w-full ${className}`}>
            <div className="mr-3 text-gray-700">{icon}</div>
            {isInput ? (
                <input
                    type={type}
                    placeholder={placeholder}
                    className="bg-transparent outline-none w-full"
                    required={required}
                    value={value}
                    onChange={onChange}
                    readOnly={readOnly} // Apply readOnly prop
                    maxLength={maxLength || undefined} // Apply maxLength prop
                    pattern={pattern} // Apply pattern prop
                />) : (<textarea
                    placeholder={placeholder}
                    className="bg-transparent outline-none w-full"
                    required={required}
                    value={value}
                    onChange={onChange}
                    readOnly={readOnly} // Apply readOnly prop
                />)}

            {required && <span className="text-red-500 ml-1 text-lg">*</span>}
            {children}
        </div>
    );
}
