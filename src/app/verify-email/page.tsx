"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthShell } from "@/components/auth/AuthShell";
import { AuthLink, PrimaryAuthButton } from "@/components/auth/AuthActions";
import { useAuth } from "@/lib/auth/auth-context";
import { AUTH_API_BASE_URL } from "@/lib/auth/config";

export default function VerifyEmailPage() {
  const { resendVerification, user } = useAuth();
  const [token, setToken] = useState<string | null>(null);
  const [status, setStatus] = useState<
    "idle" | "verifying" | "verified" | "error"
  >("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [resent, setResent] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const verifyToken = params.get("token");
    if (!verifyToken) return;

    setToken(verifyToken);
    setStatus("verifying");

    void fetch(`${AUTH_API_BASE_URL}/api/auth/verify-email/${verifyToken}`, {
      method: "GET",
      credentials: "include",
    })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          message?: string;
        };
        if (!res.ok) throw new Error(data.message ?? "Unable to verify email");
        setStatus("verified");
        setMessage(data.message ?? "Email verified successfully.");
      })
      .catch((e) => {
        setStatus("error");
        setMessage(e instanceof Error ? e.message : "Unable to verify email");
      });
  }, []);

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AuthShell
        title="Verify your email"
        subtitle="Confirm your email address to secure your SamCart account."
        footer={
          <span>
            Need a different address?{" "}
            <AuthLink href="/account/profile">Edit profile</AuthLink>
          </span>
        }
      >
        <div className="space-y-4">
          <div className="rounded-[1.25rem] border border-line bg-canvas p-4">
            <p className="text-sm font-semibold text-ink">
              {status === "verified"
                ? "Email verified"
                : status === "verifying"
                  ? "Verifying…"
                  : "Check your inbox"}
            </p>
            <p className="mt-1 text-sm text-muted">
              {message ??
                (token
                  ? "We are validating your verification link."
                  : `We prepared a verification email for ${user?.email ?? "your account"}.`)}
            </p>
          </div>

          <PrimaryAuthButton
            onClick={() => {
              if (status === "verified") {
                window.location.href =
                  user?.role === "ADMIN" ? "/admin" : "/account";
              } else {
                window.location.href = "/account";
              }
            }}
          >
            {status === "verified" ? "Continue to account" : "Open account"}
          </PrimaryAuthButton>

          <button
            type="button"
            onClick={async () => {
              try {
                const data = await resendVerification();
                setResent(
                  data.already_verified
                    ? "Your email is already verified."
                    : data.verification_url
                      ? `Verification prepared: ${data.verification_url}`
                      : "Verification email prepared.",
                );
              } catch (e) {
                setResent(
                  e instanceof Error
                    ? e.message
                    : "Unable to resend verification email",
                );
              }
            }}
            className="w-full rounded-xl2 border border-line px-5 py-3 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
          >
            Resend verification email
          </button>

          {resent && (
            <p className="text-center text-xs font-medium text-success">
              {resent}
            </p>
          )}

          <div className="pt-2 text-center text-sm">
            <Link
              href="/login"
              className="text-sm font-semibold text-forest hover:underline"
            >
              Back to sign in
            </Link>
          </div>
        </div>
      </AuthShell>
      <Footer />
    </main>
  );
}
