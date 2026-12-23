
import { ReactNode, InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  icon?: ReactNode;
};

export default function Input({
  label,
  icon,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold text-muted">
        {label}
      </label>

      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted">
            {icon}
          </span>
        )}

        <input
          {...props}
          className={`glass-input ${icon ? "pl-10" : ""} ${className}`}
        />
      </div>
    </div>
  );
}
