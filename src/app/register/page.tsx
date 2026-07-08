"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthField } from "@/components/auth/AuthField";
import { AuthLink, PrimaryAuthButton } from "@/components/auth/AuthActions";
import { useAuth } from "@/lib/auth/auth-context";

export default function RegisterPage() {
  const router = useRouter();
  const { register, clearError } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async () => {
    clearError();
    setError(null);

    if (!firstName.trim() || !lastName.trim()) {
      setError("Enter your first and last name");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address");
      return;
    }
    if (password.trim().length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setSubmitting(true);
      await register({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
        confirm_password: confirmPassword,
      });
      router.push("/verify-email");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to create account");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AuthShell
        title="Create account"
        subtitle="Save builds, track orders, manage addresses, and check out faster."
        footer={
          <span>
            Already have an account? <AuthLink href="/login">Sign in</AuthLink>
          </span>
        }
      >
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <AuthField
              label="First name"
              name="firstName"
              value={firstName}
              onChange={setFirstName}
            />
            <AuthField
              label="Last name"
              name="lastName"
              value={lastName}
              onChange={setLastName}
            />
          </div>
          <AuthField
            label="Email"
            name="email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
          />
          <AuthField
            label="Phone"
            name="phone"
            value={phone}
            onChange={setPhone}
            placeholder="+1 555 123 4567"
          />
          <AuthField
            label="Password"
            name="password"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="At least 8 characters"
          />
          <AuthField
            label="Confirm password"
            name="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Repeat your password"
          />

          <div className="rounded-[1.25rem] border border-line bg-canvas p-4">
            <p className="text-sm font-semibold text-ink">
              Password requirements
            </p>
            <ul className="mt-2 space-y-1 text-xs text-muted">
              <li>• Minimum 8 characters</li>
              <li>• Include at least one letter</li>
              <li>• Include at least one number</li>
            </ul>
          </div>

          {error && (
            <p className="rounded-xl2 border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
              {error}
            </p>
          )}

          <PrimaryAuthButton
            onClick={() => void onSubmit()}
            disabled={submitting}
          >
            {submitting ? "Creating account…" : "Create account"}
          </PrimaryAuthButton>

          <p className="pt-2 text-xs leading-5 text-muted">
            By creating an account, you agree to the Terms and acknowledge the
            Privacy Policy.
          </p>
        </div>
      </AuthShell>
      <Footer />
    </main>
  );
}
