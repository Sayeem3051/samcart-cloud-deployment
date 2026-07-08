import type { DeliveryOption } from "@/lib/checkout/types";

export const deliveryOptions: DeliveryOption[] = [
  {
    id: "standard",
    label: "Standard",
    description: "Reliable delivery with careful handling.",
    price: 0,
    eta: "3–5 business days",
  },
  {
    id: "express",
    label: "Express",
    description: "Priority dispatch for faster arrival.",
    price: 24,
    eta: "1–2 business days",
  },
];

export const defaultCountry = "United States";
