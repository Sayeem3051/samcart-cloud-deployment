"use client";

import { useEffect, useMemo, useState } from "react";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AccountLayout } from "@/components/account/AccountLayout";
import { useAuth } from "@/lib/auth/auth-context";
import type { Address, AddressPayload } from "@/lib/auth/types";

const emptyForm: AddressPayload = {
  label: "",
  first_name: "",
  last_name: "",
  phone: "",
  address_line_1: "",
  address_line_2: "",
  city: "",
  state: "",
  postal_code: "",
  country: "United States",
  is_default: false,
};

export default function AccountAddressesPage() {
  const {
    user,
    isInitializing,
    isAuthenticated,
    fetchAddresses,
    createAddress,
    updateAddress,
    deleteAddress,
  } = useAuth();
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [form, setForm] = useState<AddressPayload>(emptyForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm((current) => ({
      ...current,
      first_name: current.first_name || user.first_name,
      last_name: current.last_name || user.last_name,
      phone: current.phone || user.phone || "",
    }));
  }, [user]);

  useEffect(() => {
    if (isInitializing) return;
    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    let mounted = true;
    void fetchAddresses()
      .then((rows) => {
        if (mounted) setAddresses(rows);
      })
      .catch((e) => {
        if (mounted)
          setError(e instanceof Error ? e.message : "Unable to load addresses");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [fetchAddresses, isAuthenticated, isInitializing]);

  const formTitle = useMemo(
    () => (editingId ? "Edit address" : "Add a new address"),
    [editingId],
  );

  const submitForm = async () => {
    try {
      setSaving(true);
      setError(null);
      setMessage(null);
      if (editingId) {
        const updated = await updateAddress(editingId, form);
        setAddresses((current) =>
          current.map((address) =>
            address.id === updated.id ? updated : address,
          ),
        );
        setMessage("Address updated.");
      } else {
        const created = await createAddress(form);
        setAddresses((current) => [created, ...current]);
        setMessage("Address added.");
      }
      setForm({
        ...emptyForm,
        first_name: user?.first_name ?? "",
        last_name: user?.last_name ?? "",
        phone: user?.phone ?? "",
      });
      setEditingId(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to save address");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AccountLayout title="Addresses">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">
              Saved addresses
            </h2>
            <p className="mt-2 text-sm text-muted">
              Manage your shipping destinations through the live API.
            </p>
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

          <div className="grid gap-4 md:grid-cols-2">
            {loading ? (
              <div className="rounded-[1.25rem] border border-line bg-canvas p-6 text-sm text-muted">
                Loading addresses…
              </div>
            ) : addresses.length > 0 ? (
              addresses.map((address) => (
                <div
                  key={address.id}
                  className="rounded-[1.25rem] border border-line bg-canvas p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-ink">
                        {address.label || "Address"}
                      </p>
                      {address.is_default && (
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                          Default
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate">
                    {address.first_name} {address.last_name}
                  </p>
                  <p className="text-sm text-slate">{address.address_line_1}</p>
                  {address.address_line_2 && (
                    <p className="text-sm text-slate">
                      {address.address_line_2}
                    </p>
                  )}
                  <p className="text-sm text-slate">
                    {address.city}, {address.state} {address.postal_code}
                  </p>
                  <p className="mt-3 text-xs text-muted">{address.country}</p>
                  <div className="mt-5 flex gap-2">
                    <button
                      className="rounded-xl2 border border-line px-4 py-2 text-xs font-semibold text-slate transition hover:border-forest hover:text-forest"
                      onClick={() => {
                        setEditingId(address.id);
                        setForm({
                          label: address.label ?? "",
                          first_name: address.first_name,
                          last_name: address.last_name,
                          phone: address.phone ?? "",
                          address_line_1: address.address_line_1,
                          address_line_2: address.address_line_2 ?? "",
                          city: address.city,
                          state: address.state,
                          postal_code: address.postal_code,
                          country: address.country,
                          is_default: address.is_default,
                        });
                      }}
                    >
                      Edit
                    </button>
                    <button
                      className="rounded-xl2 border border-line px-4 py-2 text-xs font-semibold text-slate transition hover:border-danger hover:text-danger"
                      onClick={async () => {
                        try {
                          await deleteAddress(address.id);
                          setAddresses((current) =>
                            current.filter((item) => item.id !== address.id),
                          );
                          setMessage("Address deleted.");
                        } catch (e) {
                          setError(
                            e instanceof Error
                              ? e.message
                              : "Unable to delete address",
                          );
                        }
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-[1.25rem] border border-dashed border-line bg-surface p-6 text-sm text-muted">
                No saved addresses yet.
              </div>
            )}

            <div className="rounded-[1.25rem] border border-dashed border-line bg-surface p-6">
              <p className="text-sm font-semibold text-ink">{formTitle}</p>
              <p className="mt-2 text-sm text-muted">
                Save shipping info for faster checkout.
              </p>
              <div className="mt-5 grid gap-3">
                <input
                  value={form.label ?? ""}
                  onChange={(e) =>
                    setForm((current) => ({
                      ...current,
                      label: e.target.value,
                    }))
                  }
                  placeholder="Label (Home, Office...)"
                  className="h-11 rounded-xl2 border border-line bg-canvas px-3 text-sm outline-none focus:border-forest"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    value={form.first_name}
                    onChange={(e) =>
                      setForm((current) => ({
                        ...current,
                        first_name: e.target.value,
                      }))
                    }
                    placeholder="First name"
                    className="h-11 rounded-xl2 border border-line bg-canvas px-3 text-sm outline-none focus:border-forest"
                  />
                  <input
                    value={form.last_name}
                    onChange={(e) =>
                      setForm((current) => ({
                        ...current,
                        last_name: e.target.value,
                      }))
                    }
                    placeholder="Last name"
                    className="h-11 rounded-xl2 border border-line bg-canvas px-3 text-sm outline-none focus:border-forest"
                  />
                </div>
                <input
                  value={form.phone ?? ""}
                  onChange={(e) =>
                    setForm((current) => ({
                      ...current,
                      phone: e.target.value,
                    }))
                  }
                  placeholder="Phone"
                  className="h-11 rounded-xl2 border border-line bg-canvas px-3 text-sm outline-none focus:border-forest"
                />
                <input
                  value={form.address_line_1}
                  onChange={(e) =>
                    setForm((current) => ({
                      ...current,
                      address_line_1: e.target.value,
                    }))
                  }
                  placeholder="Address line 1"
                  className="h-11 rounded-xl2 border border-line bg-canvas px-3 text-sm outline-none focus:border-forest"
                />
                <input
                  value={form.address_line_2 ?? ""}
                  onChange={(e) =>
                    setForm((current) => ({
                      ...current,
                      address_line_2: e.target.value,
                    }))
                  }
                  placeholder="Address line 2 (optional)"
                  className="h-11 rounded-xl2 border border-line bg-canvas px-3 text-sm outline-none focus:border-forest"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    value={form.city}
                    onChange={(e) =>
                      setForm((current) => ({
                        ...current,
                        city: e.target.value,
                      }))
                    }
                    placeholder="City"
                    className="h-11 rounded-xl2 border border-line bg-canvas px-3 text-sm outline-none focus:border-forest"
                  />
                  <input
                    value={form.state}
                    onChange={(e) =>
                      setForm((current) => ({
                        ...current,
                        state: e.target.value,
                      }))
                    }
                    placeholder="State"
                    className="h-11 rounded-xl2 border border-line bg-canvas px-3 text-sm outline-none focus:border-forest"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    value={form.postal_code}
                    onChange={(e) =>
                      setForm((current) => ({
                        ...current,
                        postal_code: e.target.value,
                      }))
                    }
                    placeholder="Postal code"
                    className="h-11 rounded-xl2 border border-line bg-canvas px-3 text-sm outline-none focus:border-forest"
                  />
                  <input
                    value={form.country}
                    onChange={(e) =>
                      setForm((current) => ({
                        ...current,
                        country: e.target.value,
                      }))
                    }
                    placeholder="Country"
                    className="h-11 rounded-xl2 border border-line bg-canvas px-3 text-sm outline-none focus:border-forest"
                  />
                </div>
                <label className="flex items-center gap-2 text-sm text-slate">
                  <input
                    type="checkbox"
                    checked={Boolean(form.is_default)}
                    onChange={(e) =>
                      setForm((current) => ({
                        ...current,
                        is_default: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded border-line text-forest focus:ring-forest"
                  />
                  Set as default address
                </label>
                <div className="flex gap-3">
                  <button
                    onClick={() => void submitForm()}
                    disabled={saving}
                    className="rounded-xl2 bg-forest px-4 py-2 text-xs font-semibold text-white transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving
                      ? "Saving…"
                      : editingId
                        ? "Update address"
                        : "Add address"}
                  </button>
                  {editingId && (
                    <button
                      onClick={() => {
                        setEditingId(null);
                        setForm({
                          ...emptyForm,
                          first_name: user?.first_name ?? "",
                          last_name: user?.last_name ?? "",
                          phone: user?.phone ?? "",
                        });
                      }}
                      className="rounded-xl2 border border-line px-4 py-2 text-xs font-semibold text-slate transition hover:border-forest hover:text-forest"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </AccountLayout>
      <Footer />
    </main>
  );
}
