"use client";

import { motion } from "framer-motion";
import type { Product } from "@/lib/products";
import { useWishlist } from "@/lib/wishlist/wishlist-context";

export function WishlistButton({ product, size = "md" }: { product: Product; size?: "sm" | "md" }) {
  const { toggle, isSaved } = useWishlist();
  const saved = isSaved(product.slug);

  const base =
    size === "sm"
      ? "h-9 w-9 rounded-xl2"
      : "h-11 w-11 rounded-xl2";

  return (
    <motion.button
      type="button"
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      onClick={() => toggle(product)}
      className={`${base} inline-flex items-center justify-center border border-line bg-surface text-slate transition-colors hover:border-forest hover:text-forest`}
      aria-label={saved ? "Remove from wishlist" : "Add to wishlist"}
      title={saved ? "Saved" : "Save"}
    >
      <span className={saved ? "text-forest" : ""}>{saved ? "♥" : "♡"}</span>
    </motion.button>
  );
}
