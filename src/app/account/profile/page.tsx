"use client";

import { useEffect, useState } from "react";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AccountLayout } from "@/components/account/AccountLayout";
import { useAuth } from "@/lib/auth/auth-context";

export default function AccountProfilePage() {
  const { user, updateProfile } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setFirstName(user.first_name ?? "");
    setLastName(user.last_name ?? "");
    setEmail(user.email ?? "");
    setPhone(user.phone ?? "");
    setAvatarUrl(user.avatar_url ?? "");
  }, [user]);

  const onSave = async () => {
    setError(null);
    setMessage(null);

    try {
      setSaving(true);
      await updateProfile({
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        phone: phone.trim(),
        avatar_url: avatarUrl.trim(),
      });
      setMessage("Profile updated successfully.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save profile");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AccountLayout title="Profile">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">
              Profile details
            </h2>
            <p className="mt-2 text-sm text-muted">
              Update your account identity and avatar.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-ink">First name</span>
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-ink">Last name</span>
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-semibold text-ink">Email</span>
              <input
                value={email}
                disabled
                type="email"
                className="h-11 w-full rounded-xl2 border border-line bg-canvas px-3 text-sm text-muted outline-none"
              />
            </label>
            <label className="space-y-2">
              <span className="text-sm font-semibold text-ink">Phone</span>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
              />
            </label>
          </div>

          <label className="space-y-2">
            <span className="text-sm font-semibold text-ink">Avatar URL</span>
            <input
              value={avatarUrl}
              onChange={(e) => setAvatarUrl(e.target.value)}
              placeholder="https://..."
              className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
            />
          </label>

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

          <button
            onClick={() => void onSave()}
            disabled={saving}
            className="rounded-xl2 bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? "Saving…" : "Save changes"}
          </button>
        </div>
      </AccountLayout>
      <Footer />
    </main>
  );
}
