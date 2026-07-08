"use client";

import type { PaymentForm as PaymentFormType } from "@/lib/checkout/types";
import { formatCardNumber, formatExpiry } from "@/lib/checkout/format";
import { Field } from "@/components/checkout/Field";

export function PaymentForm({
  value,
  onChange,
  errors,
}: {
  value: PaymentFormType;
  onChange: (next: PaymentFormType) => void;
  errors: Record<string, string>;
}) {
  return (
    <div className="space-y-4">
      <Field
        label="Name on card"
        name="cardName"
        value={value.cardName}
        onChange={(cardName) => onChange({ ...value, cardName })}
        placeholder="Name as printed"
        error={errors.cardName}
      />
      <Field
        label="Card number"
        name="cardNumber"
        value={value.cardNumber}
        onChange={(cardNumber) => onChange({ ...value, cardNumber: formatCardNumber(cardNumber) })}
        placeholder="1234 5678 9012 3456"
        error={errors.cardNumber}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Expiry"
          name="expiry"
          value={value.expiry}
          onChange={(expiry) => onChange({ ...value, expiry: formatExpiry(expiry) })}
          placeholder="MM/YY"
          error={errors.expiry}
        />
        <Field
          label="CVC"
          name="cvc"
          value={value.cvc}
          onChange={(cvc) => onChange({ ...value, cvc })}
          placeholder="123"
          error={errors.cvc}
        />
      </div>

      <label className="flex items-center gap-2 pt-2 text-sm text-slate">
        <input
          type="checkbox"
          checked={value.billingSameAsShipping}
          onChange={(event) =>
            onChange({ ...value, billingSameAsShipping: event.target.checked })
          }
          className="h-4 w-4 rounded border-line text-forest focus:ring-forest"
        />
        Billing address is the same as shipping
      </label>
    </div>
  );
}
