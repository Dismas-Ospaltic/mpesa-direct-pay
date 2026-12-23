
import { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "outline" | "danger";
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "bg-[var(--primary)] text-[var(--primary-text)] hover:opacity-90 shadow-lg shadow-emerald-900/10",
    secondary:
      "bg-primary-soft text-primary hover:opacity-80",
    outline:
      "border border-[var(--border-strong)] hover:bg-primary-soft",
    danger:
      "bg-rose-500/10 text-rose-500 hover:bg-rose-500/20",
  };

  return (
    <button
      {...props}
      className={`
        inline-flex items-center justify-center gap-2
        rounded-xl px-4 py-3 text-sm font-semibold
        transition-all duration-200 active:scale-[0.98]
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${className}
      `}
    >
      {children}
    </button>
  );
}
