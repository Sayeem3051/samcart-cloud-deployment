"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function ConfirmationScreen({ orderId }: { orderId: string }) {
  return (
    <div className="shell py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-2xl rounded-[2rem] border border-line bg-surface p-10 text-center shadow-soft"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white">
          ✓
        </div>
        <h1 className="mt-6 text-4xl font-semibold tracking-[-0.05em] text-ink">
          Your order has been placed
        </h1>
        <p className="mt-3 text-base leading-7 text-muted">
          We’re preparing your components for dispatch. This is a UI-only
          checkout flow — no payment was processed.
        </p>

        <div className="mt-8 grid gap-4 rounded-[1.25rem] border border-line bg-canvas p-6 text-left">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
              Order reference
            </p>
            <p className="mt-2 font-mono text-sm text-ink">{orderId}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[1rem] border border-line bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                Status
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">Processing</p>
            </div>
            <div className="rounded-[1rem] border border-line bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                Delivery
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">
                3–5 business days
              </p>
            </div>
            <div className="rounded-[1rem] border border-line bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                Support
              </p>
              <p className="mt-2 text-sm font-semibold text-ink">24/7</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/shop"
            className="inline-flex items-center justify-center rounded-xl2 bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
          >
            Continue shopping
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-xl2 border border-line px-6 py-3 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
          >
            Back to home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
