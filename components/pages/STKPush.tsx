
"use client";

import { useState } from "react";
import {
  Smartphone,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

import GlassCard from "../ui/GlassCard";
import Button from "../ui/Button";
import Input from "../ui/Input";
import SectionHeader from "../ui/SectionHeader";

export default function STKPush() {
  const [phone, setPhone] = useState("");
  const [amount, setAmount] = useState("500");
  const [reference, setReference] = useState("JENT-001");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const triggerSTK = (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);
    setSuccess(false);

    // Mock request delay to simulate a payment request.
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1200);
  };

  return (
    <div className="page-animation max-w-3xl">
      <SectionHeader
        title="STK Push"
        description="Request payments directly from your customers' M-Pesa accounts."
      />

      <div className="grid grid-cols-1 md:grid-cols-5 gap-5">

        <div className="md:col-span-3">
          <GlassCard>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
                <Smartphone size={21} />
              </div>

              <div>
                <h3 className="font-bold text-sm">
                  Lipa na M-Pesa
                </h3>
                <p className="text-xs text-muted">
                  Customer payment request
                </p>
              </div>
            </div>

            <form onSubmit={triggerSTK} className="space-y-5">

              <Input
                label="Customer Phone Number"
                placeholder="0712345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                type="tel"
              />

              <Input
                label="Amount (KES)"
                placeholder="500"
                type="number"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />

              <div>
                <p className="text-xs text-muted font-semibold mb-2">
                  Quick Amount
                </p>

                <div className="grid grid-cols-4 gap-2">
                  {["500", "1000", "2500", "5000"].map((value) => (
                    <button
                      type="button"
                      key={value}
                      onClick={() => setAmount(value)}
                      className={`py-2 rounded-lg text-xs font-bold border transition ${
                        amount === value
                          ? "bg-primary-soft text-primary border-[var(--primary)]"
                          : "border-[var(--border)] hover:bg-primary-soft"
                      }`}
                    >
                      {Number(value).toLocaleString("en-KE")}
                    </button>
                  ))}
                </div>
              </div>

              <Input
                label="Account Reference"
                placeholder="JENT-001"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                required
              />

              <Button
                type="submit"
                className="w-full"
                disabled={loading}
              >
                {loading ? "Sending request..." : "Trigger STK Prompt"}
                {!loading && <ArrowRight size={17} />}
              </Button>

              {success && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600">
                  <div className="flex items-center gap-2 font-bold text-sm">
                    <CheckCircle2 size={18} />
                    Demo request submitted
                  </div>

                  <p className="text-xs mt-2">
                    A simulated STK request for KES {amount} has been created for {phone}.
                  </p>
                </div>
              )}
            </form>
          </GlassCard>
        </div>

        <div className="md:col-span-2 space-y-4">
          <GlassCard>
            <div className="w-10 h-10 rounded-xl bg-primary-soft text-primary flex items-center justify-center mb-4">
              <ShieldCheck size={20} />
            </div>

            <h3 className="font-bold text-sm">
              Secure Payments
            </h3>

            <p className="text-xs text-muted mt-2 leading-relaxed">
              Customers authorize payments using their M-Pesa PIN on their own devices.
            </p>
          </GlassCard>

          <GlassCard>
            <p className="text-xs font-semibold text-muted">
              ENVIRONMENT
            </p>

            <div className="flex items-center gap-2 mt-3 text-amber-500 text-sm font-bold">
              <span className="w-2 h-2 bg-amber-500 rounded-full" />
              Mock Simulator
            </div>

            <p className="text-[11px] text-muted mt-3 leading-relaxed">
              No real M-Pesa request is sent. This is frontend testing only.
            </p>
          </GlassCard>
        </div>

      </div>
    </div>
  );
}
