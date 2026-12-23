
import { ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  strong?: boolean;
};

export default function GlassCard({
  children,
  className = "",
  strong = false,
}: GlassCardProps) {
  return (
    <div
      className={`${strong ? "glass-strong" : "glass"} app-card ${className}`}
    >
      {children}
    </div>
  );
}
