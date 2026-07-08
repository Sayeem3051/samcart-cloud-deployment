"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";
import { WishlistButton } from "@/components/ui/WishlistButton";

const availabilityLabel: Record<Product["availability"], string> = {
  "in-stock": "In stock, ready to ship",
  "low-stock": "Low stock — order soon",
  "out-of-stock": "Currently out of stock",
};

export function PurchasePanel({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const isOutOfStock = product.availability === "out-of-stock";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.2em] text-muted">
          {product.brand}
        </p>
        <h1 className="text-3xl font-medium tracking-[-0.04em] text-ink md:text-4xl">
          {product.title}
        </h1>
        <div className="flex items-center gap-2 text-sm text-muted">
          <span className="text-gold">★ {product.rating}</span>
          <span>({product.reviewCount} reviews)</span>
        </div>
      </div>

      <div className="flex items-baseline gap-3">
        <span className="text-2xl font-medium text-ink">${product.price}</span>
        {product.compareAtPrice && (
          <span className="text-base text-muted line-through">
            ${product.compareAtPrice}
          </span>
        )}
      </div>

      <p
        className={`text-sm font-medium ${
          product.availability === "in-stock"
            ? "text-success"
            : product.availability === "low-stock"
              ? "text-gold"
              : "text-danger"
        }`}
      >
        {availabilityLabel[product.availability]}
      </p>

      <p className="body-copy text-muted">{product.description}</p>

      <div className="flex items-center gap-4">
        <div className="flex items-center rounded-xl2 border border-line">
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            className="h-11 w-11 text-lg text-slate transition-colors hover:text-ink"
            aria-label="Decrease quantity"
          >
            −
          </motion.button>
          <span className="w-8 text-center text-sm font-medium text-ink">
            {quantity}
          </span>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => setQuantity((current) => current + 1)}
            className="h-11 w-11 text-lg text-slate transition-colors hover:text-ink"
            aria-label="Increase quantity"
          >
            +
          </motion.button>
        </div>

        <motion.button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          whileHover={isOutOfStock ? undefined : { y: -2, scale: 1.01 }}
          whileTap={isOutOfStock ? undefined : { scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 22 }}
          className="flex h-11 flex-1 items-center justify-center overflow-hidden rounded-xl2 bg-forest px-6 text-sm font-medium text-white transition-colors disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={isOutOfStock ? "out" : added ? "added" : "add"}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {isOutOfStock
                ? "Out of stock"
                : added
                  ? "Added to cart"
                  : "Add to Cart"}
            </motion.span>
          </AnimatePresence>
        </motion.button>

        <WishlistButton product={product} />
      </div>

      <div className="flex items-center gap-4 border-t border-line pt-5 text-sm text-muted">
        <button className="transition-colors hover:text-ink">
          Share product
        </button>
        <span className="text-line">|</span>
        <span>Free shipping on orders over $150</span>
      </div>
    </motion.div>
  );
}
