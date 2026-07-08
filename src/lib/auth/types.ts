export type UserRole = "USER" | "ADMIN";

export type AuthUser = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  role: UserRole;
  avatar_url: string | null;
  email_verified: boolean;
  created_at: string | null;
  updated_at: string | null;
};

export type Address = {
  id: number;
  label: string | null;
  first_name: string;
  last_name: string;
  phone: string | null;
  address_line_1: string;
  address_line_2: string | null;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default: boolean;
  created_at: string | null;
  updated_at: string | null;
};

export type AuthResponse = {
  success: boolean;
  message: string;
  user: AuthUser;
  access_token: string;
  refresh_token?: string;
  token_type?: string;
  access_token_expires_in?: number;
  addresses?: Address[];
  verification_token?: string;
  verification_url?: string;
  reset_token?: string;
  reset_url?: string;
};

export type ApiErrorShape = {
  success?: boolean;
  message?: string;
  errors?: Record<string, string>;
};

export type RegisterPayload = {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  password: string;
  confirm_password: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type ProfilePayload = {
  first_name: string;
  last_name: string;
  phone: string;
  avatar_url: string;
};

export type PasswordPayload = {
  current_password: string;
  new_password: string;
  confirm_password: string;
};

export type AddressPayload = {
  label?: string;
  first_name: string;
  last_name: string;
  phone?: string;
  address_line_1: string;
  address_line_2?: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_default?: boolean;
};

export type AuthCheckResponse = {
  success: boolean;
  message: string;
  authenticated: boolean;
  user: AuthUser | null;
};
