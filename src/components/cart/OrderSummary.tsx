"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";

export function OrderSummary() {
  const { subtotal, itemCount } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const shipping = subtotal > 150 || subtotal === 0 ? 0 : 12;
  const discount = promoApplied ? subtotal * 0.1 : 0;
  const total = subtotal + shipping - discount;

  return (
    <div className="space-y-6 rounded-[1.5rem] border border-line bg-surface p-6">
      <h2 className="text-lg font-medium text-ink">Order Summary</h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-slate">
          <span>Subtotal ({itemCount} items)</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-slate">
          <span>Shipping</span>
          <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
        </div>
        {promoApplied && (
          <div className="flex justify-between text-success">
            <span>Promo discount</span>
            <span>-${discount.toFixed(2)}</span>
          </div>
        )}
        <div className="flex justify-between border-t border-line pt-3 text-base font-medium text-ink">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <input
          value={promoCode}
          onChange={(event) => setPromoCode(event.target.value)}
          placeholder="Promo code"
          className="h-11 flex-1 rounded-xl2 border border-line px-3 text-sm outline-none focus:border-forest"
        />
        <button
          onClick={() => setPromoApplied(promoCode.trim().length > 0)}
          className="rounded-xl2 border border-line px-4 text-sm font-medium text-slate transition hover:border-forest hover:text-forest"
        >
          Apply
        </button>
      </div>

      <p className="text-xs leading-5 text-muted">
        Estimated delivery: 3-5 business days. Free shipping applies to orders over $150.
      </p>

      <Link
        href="/checkout"
        className="flex h-12 w-full items-center justify-center rounded-xl2 bg-forest text-sm font-medium text-white transition hover:-translate-y-0.5"
      >
        Proceed to Checkout
      </Link>
    </div>
  );
}
