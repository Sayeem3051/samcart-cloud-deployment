"use client";

import { motion } from "framer-motion";

export function OrderTimeline({
  items,
}: {
  items: { label: string; timestamp: string; detail: string; done: boolean }[];
}) {
  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <motion.div
          key={item.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{
            duration: 0.35,
            delay: index * 0.05,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex gap-4"
        >
          <div className="flex flex-col items-center">
            <div
              className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-semibold ${
                item.done
                  ? "border-forest bg-forest text-white"
                  : "border-line bg-surface text-muted"
              }`}
            >
              {item.done ? "✓" : index + 1}
            </div>
            {index < items.length - 1 && (
              <div className="mt-2 h-full w-px bg-line" />
            )}
          </div>
          <div className="flex-1 rounded-[1.25rem] border border-line bg-canvas p-5">
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm font-semibold text-ink">{item.label}</p>
              <p className="text-xs text-muted">{item.timestamp}</p>
            </div>
            <p className="mt-2 text-sm leading-6 text-slate">{item.detail}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
