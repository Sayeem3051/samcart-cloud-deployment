"use client";

import { useEffect, useState } from "react";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthField } from "@/components/auth/AuthField";
import { AuthLink, PrimaryAuthButton } from "@/components/auth/AuthActions";
import { useAuth } from "@/lib/auth/auth-context";

export default function ForgotPasswordPage() {
  const { forgotPassword, resetPassword } = useAuth();
  const [token, setToken] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [sent, setSent] = useState(false);
  const [devResetUrl, setDevResetUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const resetToken = params.get("token");
    if (resetToken) setToken(resetToken);
  }, []);

  const onRequestReset = async () => {
    setError(null);
    setSuccess(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Enter a valid email address");
      return;
    }

    try {
      setSubmitting(true);
      const data = await forgotPassword(email.trim());
      setSent(true);
      setDevResetUrl(data.reset_url ?? null);
      setSuccess("If the account exists, a reset link has been prepared.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to send reset link");
    } finally {
      setSubmitting(false);
    }
  };

  const onResetPassword = async () => {
    setError(null);
    setSuccess(null);
    if (!token) {
      setError("Reset token is missing");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setSubmitting(true);
      await resetPassword({
        token,
        password,
        confirm_password: confirmPassword,
      });
      setSuccess("Password reset successfully. You can now sign in.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to reset password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AuthShell
        title={token ? "Choose a new password" : "Reset password"}
        subtitle={
          token
            ? "Create a new secure password for your SamCart account."
            : "We’ll prepare a reset link for your email address."
        }
        footer={
          <span>
            Remembered it? <AuthLink href="/login">Back to sign in</AuthLink>
          </span>
        }
      >
        <div className="space-y-4">
          {token ? (
            <>
              <AuthField
                label="New password"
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
              <PrimaryAuthButton
                onClick={() => void onResetPassword()}
                disabled={submitting}
              >
                {submitting ? "Resetting…" : "Reset password"}
              </PrimaryAuthButton>
            </>
          ) : sent ? (
            <div className="rounded-[1.25rem] border border-line bg-canvas p-4">
              <p className="text-sm font-semibold text-ink">Check your inbox</p>
              <p className="mt-1 text-sm text-muted">
                If an account exists for{" "}
                <span className="font-medium text-ink">{email}</span>, a reset
                link has been prepared.
              </p>
              {devResetUrl && (
                <a
                  href={devResetUrl}
                  className="mt-4 inline-flex text-sm font-semibold text-forest hover:underline"
                >
                  Open reset link (development)
                </a>
              )}
            </div>
          ) : (
            <>
              <AuthField
                label="Email"
                name="email"
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="you@example.com"
              />
              <PrimaryAuthButton
                onClick={() => void onRequestReset()}
                disabled={submitting}
              >
                {submitting ? "Sending…" : "Send reset link"}
              </PrimaryAuthButton>
            </>
          )}

          {error && (
            <p className="rounded-xl2 border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
              {error}
            </p>
          )}
          {success && (
            <p className="rounded-xl2 border border-success/30 bg-success/5 p-3 text-sm text-success">
              {success}
            </p>
          )}
        </div>
      </AuthShell>
      <Footer />
    </main>
  );
}
