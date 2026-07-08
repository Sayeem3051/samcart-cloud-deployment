export type CheckoutStep = "shipping" | "delivery" | "payment" | "review" | "confirmation";

export type ShippingForm = {
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export type DeliveryOptionId = "standard" | "express";

export type DeliveryOption = {
  id: DeliveryOptionId;
  label: string;
  description: string;
  price: number;
  eta: string;
};

export type PaymentForm = {
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
  billingSameAsShipping: boolean;
};

export type CheckoutState = {
  step: CheckoutStep;
  shipping: ShippingForm;
  deliveryOptionId: DeliveryOptionId;
  payment: PaymentForm;
  promoCode: string;
};
