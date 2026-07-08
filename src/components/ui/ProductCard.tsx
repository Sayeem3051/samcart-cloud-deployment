"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

import type { Product } from "@/lib/products";
import { WishlistButton } from "@/components/ui/WishlistButton";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { slug, title, category, price, compareAtPrice, image, availability } =
    product;
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="group flex h-full flex-col overflow-hidden rounded-[1.1rem] border border-line bg-surface shadow-card"
    >
      <Link href={`/product/${slug}`} className="block">
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#f3f1ec] dark:bg-zinc-800">
          <div className="absolute right-3 top-3 z-20">
            <WishlistButton product={product} size="sm" />
          </div>
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            className="object-cover transition duration-500 ease-out group-hover:scale-[1.06]"
            priority={false}
            unoptimized={
              typeof image === "string" && image.includes("www.lapcare.com")
            }
          />
          {availability === "low-stock" && (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-gold/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-ink">
              Low stock
            </span>
          )}
          {availability === "out-of-stock" && (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-ink/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
              Out of stock
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-4 flex-1 space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">
            {category}
          </p>
          <Link href={`/product/${slug}`} className="block">
            <h3 className="line-clamp-2 min-h-[2.5rem] text-base font-semibold leading-tight tracking-[-0.02em] text-ink transition-colors group-hover:text-forest">
              {title}
            </h3>
          </Link>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-ink">
              ${price.toLocaleString()}
            </span>
            {compareAtPrice && (
              <span className="text-xs text-muted line-through">
                ${compareAtPrice.toLocaleString()}
              </span>
            )}
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="rounded-full border border-line px-4 py-1.5 text-xs font-bold text-slate transition-colors hover:border-forest hover:bg-forest hover:text-white"
          >
            Quick add
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
