"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AccountLayout } from "@/components/account/AccountLayout";
import { useAuth } from "@/lib/auth/auth-context";

export default function AccountSettingsPage() {
  const router = useRouter();
  const { user, changePassword, resendVerification, deleteAccount, logout } =
    useAuth();
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [deletePassword, setDeletePassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savingPassword, setSavingPassword] = useState(false);
  const [deleting, setDeleting] = useState(false);

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AccountLayout title="Settings">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">
              Security settings
            </h2>
            <p className="mt-2 text-sm text-muted">
              Manage password, verification, and account lifecycle.
            </p>
          </div>

          <div className="rounded-[1.25rem] border border-line bg-canvas p-6">
            <p className="text-sm font-semibold text-ink">Email verification</p>
            <p className="mt-2 text-sm text-muted">
              Current status:{" "}
              {user?.email_verified ? "Verified" : "Pending verification"}
            </p>
            {!user?.email_verified && (
              <button
                type="button"
                onClick={async () => {
                  try {
                    const data = await resendVerification();
                    setError(null);
                    setMessage(
                      data.already_verified
                        ? "Your email is already verified."
                        : data.verification_url
                          ? `Verification prepared: ${data.verification_url}`
                          : "Verification email prepared.",
                    );
                  } catch (e) {
                    setError(
                      e instanceof Error
                        ? e.message
                        : "Unable to resend verification email",
                    );
                  }
                }}
                className="mt-4 rounded-xl2 border border-line px-4 py-2 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
              >
                Resend verification email
              </button>
            )}
          </div>

          <div className="space-y-4 rounded-[1.25rem] border border-line bg-canvas p-6">
            <p className="text-sm font-semibold text-ink">Change password</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 sm:col-span-2">
                <span className="text-sm font-semibold text-ink">
                  Current password
                </span>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold text-ink">
                  New password
                </span>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                />
              </label>
              <label className="space-y-2">
                <span className="text-sm font-semibold text-ink">
                  Confirm password
                </span>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                />
              </label>
            </div>
            <button
              type="button"
              disabled={savingPassword}
              onClick={async () => {
                try {
                  setSavingPassword(true);
                  setError(null);
                  setMessage(null);
                  await changePassword({
                    current_password: currentPassword,
                    new_password: newPassword,
                    confirm_password: confirmPassword,
                  });
                  setMessage("Password updated successfully.");
                  setCurrentPassword("");
                  setNewPassword("");
                  setConfirmPassword("");
                } catch (e) {
                  setError(
                    e instanceof Error
                      ? e.message
                      : "Unable to update password",
                  );
                } finally {
                  setSavingPassword(false);
                }
              }}
              className="rounded-xl2 bg-forest px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {savingPassword ? "Updating…" : "Update password"}
            </button>
          </div>

          <div className="space-y-4 rounded-[1.25rem] border border-danger/20 bg-danger/5 p-6">
            <p className="text-sm font-semibold text-ink">Delete account</p>
            <p className="text-sm text-muted">
              This permanently removes your account, addresses, and active
              refresh sessions.
            </p>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-ink">
                Confirm with password
              </span>
              <input
                type="password"
                value={deletePassword}
                onChange={(e) => setDeletePassword(e.target.value)}
                className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
              />
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                disabled={deleting}
                onClick={async () => {
                  try {
                    setDeleting(true);
                    setError(null);
                    setMessage(null);
                    await deleteAccount(deletePassword);
                    await logout();
                    router.push("/");
                  } catch (e) {
                    setError(
                      e instanceof Error
                        ? e.message
                        : "Unable to delete account",
                    );
                  } finally {
                    setDeleting(false);
                  }
                }}
                className="rounded-xl2 bg-danger px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting ? "Deleting…" : "Delete account"}
              </button>
            </div>
          </div>

          {message && (
            <p className="rounded-xl2 border border-success/30 bg-success/5 p-3 text-sm text-success">
              {message}
            </p>
          )}
          {error && (
            <p className="rounded-xl2 border border-danger/30 bg-danger/5 p-3 text-sm text-danger">
              {error}
            </p>
          )}
        </div>
      </AccountLayout>
      <Footer />
    </main>
  );
}
