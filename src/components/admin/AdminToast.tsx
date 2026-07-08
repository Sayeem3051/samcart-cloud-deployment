"use client";

import { AnimatePresence, motion } from "framer-motion";

export function AdminToast({
  show,
  title,
  message,
}: {
  show: boolean;
  title: string;
  message: string;
}) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-50 w-[340px] rounded-[1.25rem] border border-line bg-surface p-4 shadow-soft"
        >
          <p className="text-sm font-semibold text-ink">{title}</p>
          <p className="mt-1 text-sm text-muted">{message}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
