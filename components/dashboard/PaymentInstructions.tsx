
"use client";

import { useState } from "react";
import { Copy, Check, Smartphone } from "lucide-react";

import GlassCard from "../ui/GlassCard";

type Props = {
  paybill: string;
  prefix: string;
};

export default function PaymentInstructions({
  paybill,
  prefix,
}: Props) {
  const [copied, setCopied] = useState(false);

  const instructions = `Paybill: ${paybill}\nAccount Number: ${prefix}001`;

  const copyInstructions = async () => {
    try {
      await navigator.clipboard.writeText(instructions);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <GlassCard>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-bold text-sm">
            Payment Instructions
          </h3>

          <p className="text-xs text-muted mt-1">
            Share these details with your customers.
          </p>
        </div>

        <div className="w-10 h-10 bg-primary-soft rounded-xl flex items-center justify-center text-primary">
          <Smartphone size={19} />
        </div>
      </div>

      <div className="rounded-xl bg-primary-soft p-4 space-y-4">
        <div>
          <p className="text-[10px] text-muted font-semibold uppercase tracking-wider">
            Business Paybill
          </p>

          <p className="font-extrabold text-xl mt-1">
            {paybill}
          </p>
        </div>

        <div className="border-t border-[var(--border)] pt-3">
          <p className="text-[10px] text-muted font-semibold uppercase tracking-wider">
            Account Reference Example
          </p>

          <p className="font-bold text-base mt-1 font-mono">
            {prefix}001
          </p>
        </div>
      </div>

      <button
        onClick={copyInstructions}
        className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-[var(--border)] hover:bg-primary-soft text-sm font-semibold transition"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? "Copied" : "Copy Payment Details"}
      </button>
    </GlassCard>
  );
}
