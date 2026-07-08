import type { PaymentForm, ShippingForm } from "@/lib/checkout/types";
import { digitsOnly } from "@/lib/checkout/format";

export function validateShipping(form: ShippingForm): Record<string, string> {
  const errors: Record<string, string> = {};

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
  if (!emailOk) errors.email = "Enter a valid email address";

  if (!form.firstName.trim()) errors.firstName = "First name is required";
  if (!form.lastName.trim()) errors.lastName = "Last name is required";

  const phoneDigits = digitsOnly(form.phone);
  if (phoneDigits.length < 10) errors.phone = "Enter a valid phone number";

  if (!form.address1.trim()) errors.address1 = "Address is required";
  if (!form.city.trim()) errors.city = "City is required";
  if (!form.state.trim()) errors.state = "State is required";

  const postalDigits = digitsOnly(form.postalCode);
  if (postalDigits.length < 5) errors.postalCode = "Postal code is required";

  if (!form.country.trim()) errors.country = "Country is required";

  return errors;
}

export function validatePayment(form: PaymentForm): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!form.cardName.trim()) errors.cardName = "Name on card is required";

  const numberDigits = digitsOnly(form.cardNumber);
  if (numberDigits.length < 15) errors.cardNumber = "Enter a valid card number";

  const expiryDigits = digitsOnly(form.expiry);
  if (expiryDigits.length !== 4) errors.expiry = "Enter expiry as MM/YY";

  const cvcDigits = digitsOnly(form.cvc);
  if (cvcDigits.length < 3) errors.cvc = "Enter a valid CVC";

  return errors;
}
