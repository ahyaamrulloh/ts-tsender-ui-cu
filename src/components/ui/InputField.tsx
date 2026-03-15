import React, { useState } from "react";
 
interface InputFieldProps {
  label: string;
  placeholder?: string;
  value: string;
  type?: string;
  large?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}
 
const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder = "",
  value,
  type = "text",
  large = false,
  onChange,
}) => {
  const [focused, setFocused] = useState(false);
 
  const isFilled = value.length > 0;
  const isFloating = focused || isFilled;
 
  return (
    <div className="relative w-full">
      {/* Floating Label */}
      <label
        className={`
          absolute left-3 font-medium tracking-wide pointer-events-none
          transition-all duration-200 ease-in-out z-10
          ${isFloating
            ? "top-1.5 text-[10px] text-indigo-500"
            : large
            ? "top-4 text-base text-gray-400"
            : "top-3 text-sm text-gray-400"
          }
        `}
      >
        {label}
      </label>
 
      {/* Input */}
      <input
        type={type}
        value={value}
        placeholder={focused ? placeholder : ""}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={`
          w-full rounded-xl border bg-white pt-6 pb-2 px-3
          font-medium text-gray-800 placeholder-gray-300
          outline-none transition-all duration-200
          ${large ? "text-base min-h-[64px]" : "text-sm min-h-[52px]"}
          ${focused
            ? "border-indigo-500 ring-2 ring-indigo-100 shadow-sm"
            : "border-gray-200 hover:border-gray-300"
          }
        `}
      />
 
      {/* Bottom Accent Line */}
      <div
        className={`
          absolute bottom-0 left-3 right-3 h-[2px] rounded-full
          bg-indigo-500 transition-all duration-300 ease-out
          ${focused ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"}
        `}
        style={{ transformOrigin: "left" }}
      />
    </div>
  );
};
 
export default InputField;