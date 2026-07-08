"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthField } from "@/components/auth/AuthField";
import { AuthLink, PrimaryAuthButton } from "@/components/auth/AuthActions";
import { useAuth } from "@/lib/auth/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { login, clearError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const emailError = useMemo(() => {
    if (!email) return undefined;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? undefined
      : "Enter a valid email address";
  }, [email]);

  const onSubmit = async () => {
    clearError();
    setError(null);
    if (emailError) {
      setError(emailError);
      return;
    }
    if (password.trim().length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    try {
      setSubmitting(true);
      const data = await login({ email: email.trim(), password });
      router.push(data.user.role === "ADMIN" ? "/admin" : "/account");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to sign in");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AuthShell
        title="Sign in"
        subtitle="Access orders, saved builds, addresses, and faster checkout."
        footer={
          <span>
            New to SamCart?{" "}
            <AuthLink href="/register">Create an account</AuthLink>
          </span>
        }
      >
        <div className="space-y-4">
          <AuthField
            label="Email"
            name="email"
            type="email"
            value={email}
            onChange={setEmail}
            placeholder="you@example.com"
            error={emailError}
          />
          <AuthField
            label="Password"
            name="password"
            type="password"
            value={password}
            onChange={setPassword}
            placeholder="••••••••"
          />
          <div className="flex items-center justify-end">
            <AuthLink href="/forgot-password">Forgot password?</AuthLink>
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
            {submitting ? "Signing in…" : "Sign in"}
          </PrimaryAuthButton>

          <p className="pt-2 text-xs leading-5 text-muted">
            By continuing, you agree to the Terms and acknowledge the Privacy
            Policy.
          </p>
        </div>
      </AuthShell>
      <Footer />
    </main>
  );
}
