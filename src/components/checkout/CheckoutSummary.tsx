"use client";

import Image from "next/image";
import { useMemo } from "react";
import { useCart } from "@/lib/cart-context";
import type { DeliveryOptionId } from "@/lib/checkout/types";
import { deliveryOptions } from "@/lib/checkout/constants";
import { formatMoney } from "@/lib/checkout/format";

export function CheckoutSummary({
  deliveryOptionId,
  promoApplied,
}: {
  deliveryOptionId: DeliveryOptionId;
  promoApplied: boolean;
}) {
  const { items, subtotal, itemCount } = useCart();

  const deliveryPrice =
    deliveryOptions.find((option) => option.id === deliveryOptionId)?.price ?? 0;

  const discount = useMemo(() => (promoApplied ? subtotal * 0.1 : 0), [promoApplied, subtotal]);
  const total = subtotal + deliveryPrice - discount;

  return (
    <aside className="space-y-6 rounded-[1.75rem] border border-line bg-surface p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-ink">Order Summary</h2>
        <p className="text-sm text-muted">{itemCount} items</p>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.slug} className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-xl2 bg-[#f3f1ec]">
              <Image src={item.image} alt={item.title} fill className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-ink">{item.title}</p>
              <p className="text-xs text-muted">
                {item.category} • Qty {item.quantity}
              </p>
            </div>
            <p className="text-sm font-semibold text-ink">
              {formatMoney(item.price * item.quantity)}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-2 border-t border-line pt-4 text-sm">
        <div className="flex justify-between text-slate">
          <span>Subtotal</span>
          <span>{formatMoney(subtotal)}</span>
        </div>
        <div className="flex justify-between text-slate">
          <span>Delivery</span>
          <span>{deliveryPrice === 0 ? "Free" : formatMoney(deliveryPrice)}</span>
        </div>
        {promoApplied && (
          <div className="flex justify-between text-success">
            <span>Promo discount</span>
            <span>-{formatMoney(discount)}</span>
          </div>
        )}
        <div className="flex justify-between border-t border-line pt-3 text-base font-semibold text-ink">
          <span>Total</span>
          <span>{formatMoney(total)}</span>
        </div>
      </div>

      <p className="text-xs leading-5 text-muted">
        Payment is UI-only in this project scaffold. No card data is processed.
      </p>
    </aside>
  );
}
