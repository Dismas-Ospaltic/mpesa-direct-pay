
"use client";

import { useState } from "react";
import { ArrowDownToLine, Wallet, Info } from "lucide-react";

import GlassCard from "../ui/GlassCard";
import Button from "../ui/Button";
import Input from "../ui/Input";
import SectionHeader from "../ui/SectionHeader";
import { mockStats, formatKES } from "@/data/mockData";

export default function Withdrawals() {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [message, setMessage] = useState("");

  const balance = mockStats.balance;

  // Illustrative demo fee only. Replace with actual
  // Safaricom B2C fee rules when integrating the API.
  const fee = amount ? Math.min(25, Number(amount) * 0.01) : 0;
  const total = Number(amount || 0) + fee;

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();

    if (total > balance) {
      setMessage("Insufficient wallet balance.");
      return;
    }

    setMessage(
      `Demo withdrawal of KES ${formatKES(Number(amount))} submitted to ${phone}.`
    );

    setPhone("");
    setAmount("");
    setNote("");
  };

  return (
    <div className="page-animation max-w-3xl">
      <SectionHeader
        title="Withdraw Funds"
        description="Transfer collected funds to an M-Pesa number."
      />

      <div className="grid grid-cols-1 md:grid-cols-5 gap-5">

        <div className="md:col-span-3">
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                <ArrowDownToLine size={21} />
              </div>

              <div>
                <h3 className="font-bold text-sm">
                  B2C Withdrawal
                </h3>
                <p className="text-xs text-muted">
                  Send money to an M-Pesa wallet.
                </p>
              </div>
            </div>

            <form onSubmit={handleWithdraw} className="space-y-5">

              <Input
                label="Recipient M-Pesa Number"
                placeholder="0712345678"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />

              <Input
                label="Amount to Withdraw (KES)"
                placeholder="5000"
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />

              <Input
                label="Withdrawal Note (Optional)"
                placeholder="Business settlement"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />

              <div className="rounded-xl bg-primary-soft p-4 space-y-3">
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Withdrawal amount</span>
                  <span className="font-bold">
                    KES {formatKES(Number(amount || 0))}
                  </span>
                </div>

                <div className="flex justify-between text-xs">
                  <span className="text-muted">Estimated B2C fee</span>
                  <span className="font-bold">
                    KES {formatKES(fee)}
                  </span>
                </div>

                <div className="border-t border-[var(--border)] pt-3 flex justify-between">
                  <span className="text-sm font-bold">Total deducted</span>
                  <span className="font-extrabold text-primary">
                    KES {formatKES(total)}
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={!amount || Number(amount) <= 0 || total > balance}
              >
                Withdraw Now
              </Button>

              {message && (
                <p className="text-xs text-primary font-semibold">
                  {message}
                </p>
              )}
            </form>
          </GlassCard>
        </div>

        <div className="md:col-span-2">
          <GlassCard>
            <Wallet size={23} className="text-primary mb-4" />

            <p className="text-xs text-muted">
              Available for Withdrawal
            </p>

            <h2 className="text-2xl font-extrabold mt-2">
              KES {formatKES(balance)}
            </h2>

            <button
              onClick={() => setAmount(String(balance))}
              className="text-xs font-bold text-primary mt-4"
            >
              Use maximum balance
            </button>

            <div className="border-t border-[var(--border)] mt-5 pt-4">
              <div className="flex gap-2 text-muted">
                <Info size={16} className="shrink-0" />
                <p className="text-[10px] leading-relaxed">
                  This is a mock withdrawal interface. No actual B2C payment will be initiated.
                </p>
              </div>
            </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
}
