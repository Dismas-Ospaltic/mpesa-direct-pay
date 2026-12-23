
"use client";

import { useState } from "react";
import {
  Eye,
  EyeOff,
  ArrowDownToLine,
  Smartphone,
  Copy,
  Check,
} from "lucide-react";

import Button from "../ui/Button";
import { formatKES } from "@/data/mockData";

type Props = {
  balance: number;
  paybill: string;
  onSTK: () => void;
  onWithdraw: () => void;
};

export default function BalanceCard({
  balance,
  paybill,
  onSTK,
  onWithdraw,
}: Props) {
  const [visible, setVisible] = useState(true);
  const [copied, setCopied] = useState(false);

  // Copy Paybill number to clipboard.
  const copyPaybill = async () => {
    try {
      await navigator.clipboard.writeText(paybill);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative overflow-hidden rounded-[28px] p-6 sm:p-8 text-white bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-900 shadow-xl shadow-emerald-900/15">
      {/* Decorative background effects */}
      <div className="absolute -right-10 -top-16 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-20 -left-10 w-52 h-52 bg-teal-300/20 rounded-full blur-3xl" />

      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-emerald-100/80">
              Total Paybill Balance
            </p>

            <div className="flex items-center gap-2 mt-2">
              <span className="text-[10px] bg-white/15 border border-white/15 rounded-full px-3 py-1 font-semibold">
                PAYBILL {paybill}
              </span>

              <span className="text-[10px] text-emerald-100">
                <span className="inline-block w-1.5 h-1.5 bg-emerald-300 rounded-full mr-1" />
                Demo balance
              </span>
            </div>
          </div>

          <button
            onClick={() => setVisible(!visible)}
            className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center"
            aria-label="Toggle balance visibility"
          >
            {visible ? <Eye size={18} /> : <EyeOff size={18} />}
          </button>
        </div>

        <div className="mt-7 mb-8">
          <p className="text-sm text-emerald-100/80 mb-1">
            Available balance
          </p>

          <div className="flex items-baseline gap-2">
            <span className="text-lg font-medium text-emerald-100">
              KES
            </span>

            <span className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              {visible ? formatKES(balance) : "••••••••"}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Button
            onClick={onSTK}
            className="flex-1 bg-white text-emerald-800 hover:bg-emerald-50"
          >
            <Smartphone size={17} />
            STK Push
          </Button>

          <Button
            onClick={onWithdraw}
            className="flex-1 bg-white/15 text-white border border-white/20 hover:bg-white/25"
          >
            <ArrowDownToLine size={17} />
            Withdraw
          </Button>

          <button
            onClick={copyPaybill}
            className="w-12 h-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center"
            aria-label="Copy Paybill number"
            title="Copy Paybill number"
          >
            {copied ? <Check size={18} /> : <Copy size={18} />}
          </button>
        </div>
      </div>
    </div>
  );
}
