"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export function PrimaryAuthButton({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { y: -2, scale: 1.01 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className="flex h-11 w-full items-center justify-center rounded-xl2 bg-forest text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
    >
      {children}
    </motion.button>
  );
}

export function AuthLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="text-sm font-semibold text-forest hover:underline">
      {children}
    </Link>
  );
}
