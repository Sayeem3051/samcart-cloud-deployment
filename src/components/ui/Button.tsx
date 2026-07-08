"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type ButtonProps = {
  href?: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
};

const styles = {
  primary: "bg-forest text-white shadow-card hover:bg-[#173a2d]",
  secondary: "border border-line bg-surface text-ink hover:border-[#d8d4ca]",
};

const springTransition = {
  type: "spring" as const,
  stiffness: 400,
  damping: 22,
};

export function Button({
  href,
  children,
  variant = "primary",
  onClick,
  disabled,
  type = "button",
}: ButtonProps) {
  const className = `inline-flex items-center justify-center rounded-xl2 px-5 py-3 text-sm font-medium transition-colors duration-300 ${styles[variant]} ${
    disabled ? "cursor-not-allowed opacity-60" : ""
  }`;

  if (href) {
    return (
      <motion.div
        className="inline-block"
        whileHover={disabled ? undefined : { y: -2, scale: 1.02 }}
        whileTap={disabled ? undefined : { scale: 0.97 }}
        transition={springTransition}
      >
        <Link href={href} className={className}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      className={className}
      onClick={onClick}
      disabled={disabled}
      type={type}
      whileHover={disabled ? undefined : { y: -2, scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={springTransition}
    >
      {children}
    </motion.button>
  );
}
