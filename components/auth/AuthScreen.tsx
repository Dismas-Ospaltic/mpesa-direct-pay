//components/auth/AuthScreen.tsx
"use client";

import { useState } from "react";
import {
  Wallet,
  ShieldCheck,
  Zap,
  ArrowLeftRight,
} from "lucide-react";

import RegisterForm from "./RegisterForm";
import LoginForm from "./LoginForm";
import ThemeToggle from "../ui/ThemeToggle";

type Props = {
  theme: "light" | "dark";
  toggleTheme: () => void;
  onRegister: (data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => Promise<void>;
  onLogin: (email: string, password: string) => Promise<void>;
};

export default function AuthScreen({
  theme,
  toggleTheme,
  onRegister,
  onLogin,
}: Props) {
  const [mode, setMode] = useState<"login" | "register">("register");

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-8">
      <div className="ambient-background">
        <div className="ambient-orb orb-one" />
        <div className="ambient-orb orb-two" />
      </div>

      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-10 items-center">

        {/* Branding and introduction */}
        <div className="hidden lg:block">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-14 h-14 rounded-2xl bg-[var(--primary)] text-[var(--primary-text)] flex items-center justify-center shadow-lg">
              <Wallet size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold">
                M-Pesa Direct Pay
              </h1>

              <p className="text-xs text-muted">
                BUSINESS PAYMENT MANAGEMENT
              </p>
            </div>
          </div>

          <h2 className="text-5xl font-extrabold leading-tight tracking-tight">
            Your payments.
            <br />
            Your business.
            <br />
            <span className="text-primary">
              One platform.
            </span>
          </h2>

          <p className="text-muted mt-6 max-w-md leading-relaxed">
            Collect customer payments, manage Paybill transactions
            and transfer funds directly to M-Pesa wallets.
          </p>

          <div className="space-y-5 mt-10">
            {[
              {
                icon: Zap,
                title: "Instant collections",
                text: "Request customer payments through STK Push.",
              },
              {
                icon: ArrowLeftRight,
                title: "Easy withdrawals",
                text: "Manage business payouts from one dashboard.",
              },
              {
                icon: ShieldCheck,
                title: "Centralized management",
                text: "Keep track of your payment activity.",
              },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex items-center gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary-soft text-primary flex items-center justify-center">
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold">{item.title}</h3>
                    <p className="text-xs text-muted mt-1">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Authentication form */}
        <div className="w-full max-w-md mx-auto">
          <div className="flex justify-between items-center mb-5 lg:justify-end">
            <div className="flex items-center gap-2 lg:hidden">
              <div className="w-9 h-9 rounded-xl bg-[var(--primary)] text-[var(--primary-text)] flex items-center justify-center">
                <Wallet size={19} />
              </div>

              <span className="font-extrabold text-sm">
                M-Pesa Direct Pay
              </span>
            </div>

            <ThemeToggle
              theme={theme}
              toggleTheme={toggleTheme}
            />
          </div>

          {mode === "register" ? (
            <RegisterForm
              onSubmit={onRegister}
              onLogin={() => setMode("login")}
            />
          ) : (
            <LoginForm
              onSubmit={onLogin}
              onRegister={() => setMode("register")}
            />
          )}

          <p className="text-center text-[10px] text-muted mt-5">
            Frontend demonstration environment · Mock data only
          </p>
        </div>
      </div>
    </div>
  );
}
