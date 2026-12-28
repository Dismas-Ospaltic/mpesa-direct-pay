//components/auth/RegisterForm.tsx
"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Lock,
  ArrowRight,
} from "lucide-react";

import Input from "../ui/Input";
import Button from "../ui/Button";
import GlassCard from "../ui/GlassCard";

type Props = {
  onSubmit: (data: {
    fullName: string;
    email: string;
    phone: string;
    password: string;
  }) => Promise<void>;
  onLogin: () => void;
};

export default function RegisterForm({
  onSubmit,
  onLogin,
}: Props) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const update = (field: string, value: string) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      await onSubmit({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <GlassCard className="!p-6 sm:!p-8">
      <div className="mb-7">
        <p className="text-xs text-primary font-bold tracking-wider uppercase">
          Get started
        </p>

        <h2 className="text-2xl font-extrabold mt-2">
          Create your account
        </h2>

        <p className="text-sm text-muted mt-2">
          Set up your account to start managing M-Pesa payments.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          placeholder="Enter your full name"
          icon={<User size={17} />}
          value={form.fullName}
          onChange={(e) => update("fullName", e.target.value)}
          required
        />

        <Input
          label="Email Address"
          placeholder="name@example.com"
          type="email"
          icon={<Mail size={17} />}
          value={form.email}
          onChange={(e) => update("email", e.target.value)}
          required
        />

        <Input
          label="M-Pesa Phone Number"
          placeholder="0712345678"
          type="tel"
          icon={<Phone size={17} />}
          value={form.phone}
          onChange={(e) => update("phone", e.target.value)}
          required
        />

        <Input
          label="Password"
          placeholder="Minimum 8 characters"
          type="password"
          icon={<Lock size={17} />}
          value={form.password}
          onChange={(e) => update("password", e.target.value)}
          required
        />

        <Input
          label="Confirm Password"
          placeholder="Repeat your password"
          type="password"
          icon={<Lock size={17} />}
          value={form.confirmPassword}
          onChange={(e) => update("confirmPassword", e.target.value)}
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
          {loading ? "Creating account..." : "Continue to Business Setup"}
          {!loading && <ArrowRight size={17} />}
        </Button>
      </form>

      <div className="mt-6 text-center text-xs text-muted">
        Already have an account?{" "}
        <button
          type="button"
          onClick={onLogin}
          className="text-primary font-bold"
        >
          Sign in
        </button>
      </div>
    </GlassCard>
  );
}
