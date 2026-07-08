"use client";

import Image from "next/image";
import Link from "next/link";
import type { CartItem } from "@/lib/cart-context";
import { useCart } from "@/lib/cart-context";

export function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 border-b border-line py-6 last:border-none">
      <Link href={`/product/${item.slug}`} className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl2 bg-[#f3f1ec]">
        <Image src={item.image} alt={item.title} fill className="object-cover" />
      </Link>
      <div className="flex flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-muted">{item.category}</p>
          <Link href={`/product/${item.slug}`} className="text-base font-medium text-ink transition hover:text-forest">
            {item.title}
          </Link>
          <button
            onClick={() => removeItem(item.slug)}
            className="mt-2 block text-xs font-medium text-danger transition hover:underline"
          >
            Remove
          </button>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center rounded-xl2 border border-line">
            <button
              onClick={() => updateQuantity(item.slug, item.quantity - 1)}
              className="h-9 w-9 text-slate transition hover:text-ink"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-8 text-center text-sm font-medium text-ink">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.slug, item.quantity + 1)}
              className="h-9 w-9 text-slate transition hover:text-ink"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <p className="w-16 text-right text-sm font-medium text-ink">
            ${(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
      </div>
    </div>
  );
}
