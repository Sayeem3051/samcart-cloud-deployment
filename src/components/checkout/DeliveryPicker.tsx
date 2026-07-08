"use client";

import type { DeliveryOptionId } from "@/lib/checkout/types";
import { deliveryOptions } from "@/lib/checkout/constants";

export function DeliveryPicker({
  value,
  onChange,
}: {
  value: DeliveryOptionId;
  onChange: (id: DeliveryOptionId) => void;
}) {
  return (
    <div className="space-y-3">
      {deliveryOptions.map((option) => {
        const selected = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            className={`w-full rounded-[1.25rem] border p-5 text-left transition ${
              selected ? "border-forest" : "border-line hover:border-[#d8d4ca]"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-ink">{option.label}</p>
                <p className="mt-1 text-sm text-muted">{option.description}</p>
                <p className="mt-2 text-xs font-medium text-slate">ETA: {option.eta}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-ink">
                  {option.price === 0 ? "Free" : `$${option.price.toFixed(2)}`}
                </span>
                <span
                  className={`mt-0.5 inline-flex h-5 w-5 items-center justify-center rounded-full border text-[10px] ${
                    selected ? "border-forest bg-forest text-white" : "border-line text-muted"
                  }`}
                >
                  {selected ? "✓" : ""}
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
