//components/auth/LoginForm.tsx
"use client";

import { useState } from "react";
import { Mail, Lock, ArrowRight } from "lucide-react";

import Input from "../ui/Input";
import Button from "../ui/Button";
import GlassCard from "../ui/GlassCard";

type Props = {
  onSubmit: (email: string, password: string) => Promise<void>;
  onRegister: () => void;
};

export default function LoginForm({
  onSubmit,
  onRegister,
}: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await onSubmit(email, password);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to sign in."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard className="!p-6 sm:!p-8">
      <div className="mb-7">
        <p className="text-xs text-primary font-bold tracking-wider uppercase">
          Welcome back
        </p>

        <h2 className="text-2xl font-extrabold mt-2">
          Sign in to your wallet
        </h2>

        <p className="text-sm text-muted mt-2">
          Access your business payments and transactions.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          label="Email Address"
          type="email"
          placeholder="name@example.com"
          icon={<Mail size={17} />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <Input
          label="Password"
          type="password"
          placeholder="Enter your password"
          icon={<Lock size={17} />}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <p role="alert" className="text-xs text-rose-500 font-semibold">
            {error}
          </p>
        )}

        <Button
          type="submit"
          className="w-full"
          disabled={loading}
        >
          {loading ? "Signing in..." : "Sign In to Wallet"}
          {!loading && <ArrowRight size={17} />}
        </Button>
      </form>

      <div className="mt-6 text-center text-xs text-muted">
        Don't have an account?{" "}
        <button
          onClick={onRegister}
          className="text-primary font-bold"
        >
          Create account
        </button>
      </div>
    </GlassCard>
  );
}
