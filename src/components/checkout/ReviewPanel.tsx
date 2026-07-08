"use client";

import type { CheckoutState } from "@/lib/checkout/types";
import { deliveryOptions } from "@/lib/checkout/constants";

export function ReviewPanel({ state }: { state: CheckoutState }) {
  const delivery = deliveryOptions.find((option) => option.id === state.deliveryOptionId);

  return (
    <div className="space-y-8">
      <div className="rounded-[1.25rem] border border-line bg-surface p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Shipping</p>
        <p className="mt-3 text-sm font-semibold text-ink">
          {state.shipping.firstName} {state.shipping.lastName}
        </p>
        <p className="mt-1 text-sm text-muted">{state.shipping.email}</p>
        <p className="mt-3 text-sm text-slate">
          {state.shipping.address1}
          {state.shipping.address2 ? `, ${state.shipping.address2}` : ""}
          , {state.shipping.city}, {state.shipping.state} {state.shipping.postalCode}
        </p>
      </div>

      <div className="rounded-[1.25rem] border border-line bg-surface p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Delivery</p>
        <p className="mt-3 text-sm font-semibold text-ink">{delivery?.label}</p>
        <p className="mt-1 text-sm text-muted">{delivery?.eta}</p>
      </div>

      <div className="rounded-[1.25rem] border border-line bg-surface p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Payment</p>
        <p className="mt-3 text-sm font-semibold text-ink">Card</p>
        <p className="mt-1 text-sm text-muted">Ending in {state.payment.cardNumber.replace(/\D+/g, "").slice(-4) || "••••"}</p>
      </div>
    </div>
  );
}
