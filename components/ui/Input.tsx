
// import { ReactNode, InputHTMLAttributes } from "react";

// type InputProps = InputHTMLAttributes<HTMLInputElement> & {
//   label: string;
//   icon?: ReactNode;
// };

// export default function Input({
//   label,
//   icon,
//   className = "",
//   ...props
// }: InputProps) {
//   return (
//     <div className="space-y-2">
//       <label className="block text-xs font-semibold text-muted">
//         {label}
//       </label>

//       <div className="relative">
//         {icon && (
//           <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
//             {icon}
//           </span>
//         )}

//         <input
//           {...props}
//           className={`glass-input ${icon ? "pl-10" : ""} ${className}`}
//         />
//       </div>
//     </div>
//   );
// }


"use client";

import { ReactNode } from "react";

type InputProps = {
  label: string;
  placeholder?: string;
  type?: string;
  icon?: ReactNode;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
  name?: string;
  autoComplete?: string;
};

export default function Input({
  label,
  placeholder,
  type = "text",
  icon,
  value,
  onChange,
  required = false,
  disabled = false,
  name,
  autoComplete,
}: InputProps) {
  return (
    <div className="w-full space-y-2">
      {/* Input label */}
      <label className="block text-sm font-semibold">
        {label}
      </label>

      {/* Relative wrapper positions the icon inside the input */}
      <div className="relative w-full">

        {/* Leading icon */}
        {icon && (
          <span
            className="
              absolute left-4 top-1/2
              -translate-y-1/2
              flex items-center justify-center
              text-muted
              pointer-events-none
              z-10
            "
          >
            {icon}
          </span>
        )}

        {/* Input field */}
        <input
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          className={`
            w-full h-12
            rounded-xl
            border border-[var(--border)]
            bg-[var(--input-bg)]
            text-[var(--foreground)]
            text-sm
            outline-none
            transition-all
            placeholder:text-muted/70
            focus:border-[var(--primary)]
            focus:ring-2
            focus:ring-[var(--primary)]/15
            disabled:opacity-60
            disabled:cursor-not-allowed
            ${icon ? "pl-12 pr-4" : "px-4"}
          `}
        />
      </div>
    </div>
  );
}
