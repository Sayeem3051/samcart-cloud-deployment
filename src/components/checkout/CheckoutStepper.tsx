"use client";

import { motion } from "framer-motion";
import type { CheckoutStep } from "@/lib/checkout/types";

const steps: { id: CheckoutStep; label: string }[] = [
  { id: "shipping", label: "Shipping" },
  { id: "delivery", label: "Delivery" },
  { id: "payment", label: "Payment" },
  { id: "review", label: "Review" },
];

const order: CheckoutStep[] = ["shipping", "delivery", "payment", "review", "confirmation"];

function stepIndex(step: CheckoutStep) {
  return order.indexOf(step);
}

export function CheckoutStepper({ activeStep }: { activeStep: CheckoutStep }) {
  const active = stepIndex(activeStep);

  return (
    <div className="shell pt-8">
      <div className="rounded-[1.25rem] border border-line bg-surface p-4">
        <div className="relative grid grid-cols-4 gap-3">
          {steps.map((step, index) => {
            const isDone = index < active;
            const isActive = index === active;
            return (
              <div key={step.id} className="flex items-center gap-3">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${
                    isDone
                      ? "bg-forest text-white"
                      : isActive
                        ? "border border-forest text-forest"
                        : "border border-line text-muted"
                  }`}
                >
                  {index + 1}
                </div>
                <div className="hidden sm:block">
                  <p className={`text-sm font-medium ${isActive ? "text-ink" : "text-muted"}`}>{step.label}</p>
                </div>
              </div>
            );
          })}

          <motion.div
            className="absolute bottom-0 left-0 h-px bg-forest"
            initial={false}
            animate={{ width: `${Math.min(100, ((active + 1) / 4) * 100)}%` }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        </div>
      </div>
    </div>
  );
}
