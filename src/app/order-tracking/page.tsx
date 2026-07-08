"use client";

import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { OrderTimeline } from "@/components/orders/OrderTimeline";
import { findOrder } from "@/lib/orders";

export default function OrderTrackingPage() {
  const [orderId, setOrderId] = useState("");
  const [resultId, setResultId] = useState<string | null>(null);

  const order = resultId ? findOrder(resultId) : undefined;

  return (
    <main className="min-h-screen bg-canvas">
      <Header />

      <section className="shell py-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div className="space-y-5">
            <p className="eyebrow">Order Tracking</p>
            <h1 className="section-title">Track your shipment</h1>
            <p className="body-copy text-muted">
              Enter an order reference to see the shipment timeline. This is a UI-only scaffold.
            </p>

            <div className="rounded-[1.5rem] border border-line bg-surface p-6">
              <label className="block space-y-2">
                <span className="text-sm font-semibold text-ink">Order reference</span>
                <input
                  value={orderId}
                  onChange={(e) => setOrderId(e.target.value)}
                  placeholder="e.g. SC-A12F-9C1B"
                  className="h-11 w-full rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                />
              </label>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => setResultId(orderId.trim())}
                  className="rounded-xl2 bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Track order
                </button>
                <Link
                  href="/account/orders"
                  className="rounded-xl2 border border-line px-5 py-3 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
                >
                  View my orders
                </Link>
              </div>

              <div className="mt-6 rounded-[1.25rem] border border-line bg-canvas p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Try these</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {["SC-A12F-9C1B", "SC-19BC-02AD"].map((id) => (
                    <button
                      key={id}
                      onClick={() => {
                        setOrderId(id);
                        setResultId(id);
                      }}
                      className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-slate transition hover:border-forest hover:text-forest"
                    >
                      {id}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {resultId && !order && (
              <div className="rounded-[1.75rem] border border-dashed border-line bg-surface p-10 text-center">
                <p className="text-lg font-semibold text-ink">Order not found</p>
                <p className="mt-2 text-sm text-muted">
                  We couldn’t find that reference. Check the formatting and try again.
                </p>
              </div>
            )}

            {order && (
              <div className="space-y-6">
                <div className="rounded-[1.75rem] border border-line bg-surface p-6">
                  <div className="flex items-start justify-between gap-6">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Order</p>
                      <p className="mt-2 font-mono text-sm text-ink">{order.id}</p>
                      <p className="mt-1 text-sm text-muted">Destination: {order.destination}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Status</p>
                      <p className="mt-2 text-sm font-semibold text-ink">{order.status}</p>
                      <p className="mt-1 text-sm text-muted">Carrier: {order.carrier}</p>
                    </div>
                  </div>
                  <div className="mt-5 grid gap-3 rounded-[1.25rem] border border-line bg-canvas p-4 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-muted">Tracking code</span>
                      <span className="font-mono text-ink">{order.trackingCode}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted">Order date</span>
                      <span className="text-ink">{order.date}</span>
                    </div>
                  </div>
                </div>

                <div className="rounded-[1.75rem] border border-line bg-surface p-6">
                  <p className="text-sm font-semibold text-ink">Timeline</p>
                  <div className="mt-6">
                    <OrderTimeline items={order.timeline} />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
