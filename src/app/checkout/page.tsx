"use client";

import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { useCart } from "@/lib/cart-context";
import { CheckoutStepper } from "@/components/checkout/CheckoutStepper";
import { CheckoutSummary } from "@/components/checkout/CheckoutSummary";
import { Field } from "@/components/checkout/Field";
import { DeliveryPicker } from "@/components/checkout/DeliveryPicker";
import { PaymentForm } from "@/components/checkout/PaymentForm";
import { ReviewPanel } from "@/components/checkout/ReviewPanel";
import { ConfirmationScreen } from "@/components/checkout/ConfirmationScreen";
import type { CheckoutState, CheckoutStep } from "@/lib/checkout/types";
import { defaultCountry } from "@/lib/checkout/constants";
import { validatePayment, validateShipping } from "@/lib/checkout/validate";

function generateOrderId() {
  return `SC-${Math.random().toString(16).slice(2, 6).toUpperCase()}-${Math.random().toString(16).slice(2, 6).toUpperCase()}`;
}

const initialState: CheckoutState = {
  step: "shipping",
  shipping: {
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    postalCode: "",
    country: defaultCountry,
  },
  deliveryOptionId: "standard",
  payment: {
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
    billingSameAsShipping: true,
  },
  promoCode: "",
};

export default function CheckoutPage() {
  const { items, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [state, setState] = useState<CheckoutState>(initialState);
  const [shippingErrors, setShippingErrors] = useState<Record<string, string>>(
    {},
  );
  const [paymentErrors, setPaymentErrors] = useState<Record<string, string>>(
    {},
  );
  const [promoApplied, setPromoApplied] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  const canCheckout = items.length > 0;

  const nextStep = useMemo(() => {
    const order: CheckoutStep[] = [
      "shipping",
      "delivery",
      "payment",
      "review",
      "confirmation",
    ];
    const index = order.indexOf(state.step);
    return order[Math.min(order.length - 1, index + 1)];
  }, [state.step]);

  const prevStep = useMemo(() => {
    const order: CheckoutStep[] = [
      "shipping",
      "delivery",
      "payment",
      "review",
      "confirmation",
    ];
    const index = order.indexOf(state.step);
    return order[Math.max(0, index - 1)];
  }, [state.step]);

  const goNext = () => {
    if (state.step === "shipping") {
      const errors = validateShipping(state.shipping);
      setShippingErrors(errors);
      if (Object.keys(errors).length > 0) return;
    }

    if (state.step === "payment") {
      const errors = validatePayment(state.payment);
      setPaymentErrors(errors);
      if (Object.keys(errors).length > 0) return;
    }

    setState((current) => ({ ...current, step: nextStep }));
  };

  const goBack = () => {
    setState((current) => ({ ...current, step: prevStep }));
  };

  const placeOrder = () => {
    const newOrderId = generateOrderId();
    setOrderId(newOrderId);
    setOrderPlaced(true);
    // Delay clearing cart so confirmation UI can render.
    setTimeout(() => {
      clearCart();
      setState((current) => ({ ...current, step: "confirmation" }));
    }, 50);
  };

  if (!canCheckout && !orderPlaced) {
    return (
      <main className="min-h-screen bg-canvas">
        <Header />
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Cart", href: "/cart" },
            { label: "Checkout" },
          ]}
        />
        <div className="shell py-16">
          <div className="mx-auto max-w-2xl rounded-[2rem] border border-dashed border-line bg-surface p-14 text-center">
            <h1 className="text-3xl font-semibold tracking-[-0.04em] text-ink">
              Your cart is empty
            </h1>
            <p className="mt-3 text-sm leading-6 text-muted">
              Add products to your cart before checking out.
            </p>
            <a
              href="/shop"
              className="mt-6 inline-flex items-center justify-center rounded-xl2 bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Browse products
            </a>
          </div>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />

      <CheckoutStepper activeStep={state.step} />

      {state.step === "confirmation" && orderId ? (
        <>
          <ConfirmationScreen orderId={orderId} />
          <Footer />
        </>
      ) : (
        <section className="shell grid gap-10 py-10 lg:grid-cols-[1fr_420px]">
          <div className="space-y-6">
            {state.step === "shipping" && (
              <div className="rounded-[1.75rem] border border-line bg-surface p-6">
                <h1 className="text-2xl font-semibold tracking-[-0.04em] text-ink">
                  Shipping information
                </h1>
                <p className="mt-2 text-sm text-muted">
                  Where should we deliver your components?
                </p>

                <div className="mt-8 grid gap-4">
                  <Field
                    label="Email"
                    name="email"
                    value={state.shipping.email}
                    onChange={(email) =>
                      setState((s) => ({
                        ...s,
                        shipping: { ...s.shipping, email },
                      }))
                    }
                    placeholder="you@example.com"
                    type="email"
                    error={shippingErrors.email}
                  />

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field
                      label="First name"
                      name="firstName"
                      value={state.shipping.firstName}
                      onChange={(firstName) =>
                        setState((s) => ({
                          ...s,
                          shipping: { ...s.shipping, firstName },
                        }))
                      }
                      placeholder="First"
                      error={shippingErrors.firstName}
                    />
                    <Field
                      label="Last name"
                      name="lastName"
                      value={state.shipping.lastName}
                      onChange={(lastName) =>
                        setState((s) => ({
                          ...s,
                          shipping: { ...s.shipping, lastName },
                        }))
                      }
                      placeholder="Last"
                      error={shippingErrors.lastName}
                    />
                  </div>

                  <Field
                    label="Phone"
                    name="phone"
                    value={state.shipping.phone}
                    onChange={(phone) =>
                      setState((s) => ({
                        ...s,
                        shipping: { ...s.shipping, phone },
                      }))
                    }
                    placeholder="(555) 555-5555"
                    error={shippingErrors.phone}
                  />

                  <Field
                    label="Address"
                    name="address1"
                    value={state.shipping.address1}
                    onChange={(address1) =>
                      setState((s) => ({
                        ...s,
                        shipping: { ...s.shipping, address1 },
                      }))
                    }
                    placeholder="Street address"
                    error={shippingErrors.address1}
                  />

                  <Field
                    label="Apartment, suite, etc. (optional)"
                    name="address2"
                    value={state.shipping.address2 ?? ""}
                    onChange={(address2) =>
                      setState((s) => ({
                        ...s,
                        shipping: { ...s.shipping, address2 },
                      }))
                    }
                    placeholder="Unit"
                  />

                  <div className="grid gap-4 sm:grid-cols-3">
                    <Field
                      label="City"
                      name="city"
                      value={state.shipping.city}
                      onChange={(city) =>
                        setState((s) => ({
                          ...s,
                          shipping: { ...s.shipping, city },
                        }))
                      }
                      placeholder="City"
                      error={shippingErrors.city}
                    />
                    <Field
                      label="State"
                      name="state"
                      value={state.shipping.state}
                      onChange={(stateValue) =>
                        setState((s) => ({
                          ...s,
                          shipping: { ...s.shipping, state: stateValue },
                        }))
                      }
                      placeholder="State"
                      error={shippingErrors.state}
                    />
                    <Field
                      label="Postal code"
                      name="postalCode"
                      value={state.shipping.postalCode}
                      onChange={(postalCode) =>
                        setState((s) => ({
                          ...s,
                          shipping: { ...s.shipping, postalCode },
                        }))
                      }
                      placeholder="ZIP"
                      error={shippingErrors.postalCode}
                    />
                  </div>

                  <Field
                    label="Country"
                    name="country"
                    value={state.shipping.country}
                    onChange={(country) =>
                      setState((s) => ({
                        ...s,
                        shipping: { ...s.shipping, country },
                      }))
                    }
                    placeholder="Country"
                    error={shippingErrors.country}
                  />
                </div>
              </div>
            )}

            {state.step === "delivery" && (
              <div className="rounded-[1.75rem] border border-line bg-surface p-6">
                <h1 className="text-2xl font-semibold tracking-[-0.04em] text-ink">
                  Delivery options
                </h1>
                <p className="mt-2 text-sm text-muted">
                  Choose a delivery speed that fits your build timeline.
                </p>

                <div className="mt-8">
                  <DeliveryPicker
                    value={state.deliveryOptionId}
                    onChange={(deliveryOptionId) =>
                      setState((s) => ({ ...s, deliveryOptionId }))
                    }
                  />
                </div>
              </div>
            )}

            {state.step === "payment" && (
              <div className="rounded-[1.75rem] border border-line bg-surface p-6">
                <h1 className="text-2xl font-semibold tracking-[-0.04em] text-ink">
                  Payment method
                </h1>
                <p className="mt-2 text-sm text-muted">
                  UI-only payment form for the project demo.
                </p>

                <div className="mt-8">
                  <PaymentForm
                    value={state.payment}
                    onChange={(payment) => {
                      setPaymentErrors({});
                      setState((s) => ({ ...s, payment }));
                    }}
                    errors={paymentErrors}
                  />
                </div>
              </div>
            )}

            {state.step === "review" && (
              <div className="rounded-[1.75rem] border border-line bg-surface p-6">
                <h1 className="text-2xl font-semibold tracking-[-0.04em] text-ink">
                  Review & confirm
                </h1>
                <p className="mt-2 text-sm text-muted">
                  Confirm your details before placing your order.
                </p>

                <div className="mt-8">
                  <ReviewPanel state={state} />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={goBack}
                disabled={state.step === "shipping"}
                className="inline-flex items-center justify-center rounded-xl2 border border-line px-5 py-3 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest disabled:cursor-not-allowed disabled:opacity-50"
              >
                Back
              </button>

              {state.step === "review" ? (
                <button
                  type="button"
                  onClick={placeOrder}
                  className="inline-flex items-center justify-center rounded-xl2 bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Place order
                </button>
              ) : (
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex items-center justify-center rounded-xl2 bg-forest px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                >
                  Continue
                </button>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[1.75rem] border border-line bg-surface p-6">
              <p className="text-sm font-semibold text-ink">Promo code</p>
              <div className="mt-3 flex gap-2">
                <input
                  value={state.promoCode}
                  onChange={(event) =>
                    setState((s) => ({ ...s, promoCode: event.target.value }))
                  }
                  placeholder="Optional"
                  className="h-11 flex-1 rounded-xl2 border border-line bg-surface px-3 text-sm outline-none focus:border-forest"
                />
                <button
                  type="button"
                  onClick={() =>
                    setPromoApplied(state.promoCode.trim().length > 0)
                  }
                  className="rounded-xl2 border border-line px-4 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
                >
                  Apply
                </button>
              </div>
              {promoApplied && (
                <p className="mt-2 text-xs font-medium text-success">
                  Promo applied (10% off)
                </p>
              )}
            </div>

            <CheckoutSummary
              deliveryOptionId={state.deliveryOptionId}
              promoApplied={promoApplied}
            />
          </div>
        </section>
      )}
    </main>
  );
}
