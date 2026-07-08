"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type HoverLiftProps = {
  children: ReactNode;
  className?: string;
  y?: number;
};

export function HoverLift({ children, className, y = -6 }: HoverLiftProps) {
  return (
    <motion.div
      className={className}
      whileHover={{ y }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      {children}
    </motion.div>
  );
}
