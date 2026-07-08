"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { AUTH_API_BASE_URL } from "@/lib/auth/config";
import type {
  Address,
  AddressPayload,
  ApiErrorShape,
  AuthCheckResponse,
  AuthResponse,
  AuthUser,
  LoginPayload,
  PasswordPayload,
  ProfilePayload,
  RegisterPayload,
} from "@/lib/auth/types";

type AuthContextValue = {
  user: AuthUser | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  isAdmin: boolean;
  isInitializing: boolean;
  error: string | null;
  login: (payload: LoginPayload) => Promise<AuthResponse>;
  register: (payload: RegisterPayload) => Promise<AuthResponse>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<string | null>;
  clearError: () => void;
  authFetch: <T = unknown>(
    path: string,
    init?: RequestInit,
    retry?: boolean,
  ) => Promise<T>;
  updateProfile: (payload: ProfilePayload) => Promise<AuthUser>;
  changePassword: (payload: PasswordPayload) => Promise<void>;
  fetchAddresses: () => Promise<Address[]>;
  createAddress: (payload: AddressPayload) => Promise<Address>;
  updateAddress: (
    addressId: number,
    payload: AddressPayload,
  ) => Promise<Address>;
  deleteAddress: (addressId: number) => Promise<void>;
  resendVerification: () => Promise<{
    verification_url?: string;
    verification_token?: string;
    already_verified?: boolean;
  }>;
  forgotPassword: (
    email: string,
  ) => Promise<{ reset_url?: string; reset_token?: string }>;
  resetPassword: (payload: {
    token: string;
    password: string;
    confirm_password: string;
  }) => Promise<void>;
  deleteAccount: (password: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function buildUrl(path: string) {
  return path.startsWith("http") ? path : `${AUTH_API_BASE_URL}${path}`;
}

async function parseJson<T>(res: Response): Promise<T> {
  return (await res.json().catch(() => ({}))) as T;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isInitializing, setIsInitializing] = useState(true);
  const tokenRef = useRef<string | null>(null);
  const refreshPromiseRef = useRef<Promise<string | null> | null>(null);

  const setToken = useCallback((token: string | null) => {
    tokenRef.current = token;
    setAccessToken(token);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const refreshToken = useCallback(async () => {
    if (refreshPromiseRef.current) return refreshPromiseRef.current;

    const promise = (async () => {
      try {
        const res = await fetch(buildUrl("/api/auth/refresh"), {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({}),
        });

        const data = await parseJson<AuthResponse & ApiErrorShape>(res);
        if (!res.ok || !data.access_token || !data.user) {
          setToken(null);
          setUser(null);
          return null;
        }

        setToken(data.access_token);
        setUser(data.user);
        return data.access_token;
      } catch {
        setToken(null);
        setUser(null);
        return null;
      } finally {
        refreshPromiseRef.current = null;
      }
    })();

    refreshPromiseRef.current = promise;
    return promise;
  }, [setToken]);

  const authFetch = useCallback(
    async <T,>(
      path: string,
      init: RequestInit = {},
      retry = true,
    ): Promise<T> => {
      const headers = new Headers(init.headers ?? {});
      if (
        !headers.has("Content-Type") &&
        init.body &&
        !(init.body instanceof FormData)
      ) {
        headers.set("Content-Type", "application/json");
      }
      if (tokenRef.current && !headers.has("Authorization")) {
        headers.set("Authorization", `Bearer ${tokenRef.current}`);
      }

      const res = await fetch(buildUrl(path), {
        ...init,
        headers,
        credentials: "include",
      });

      if (res.status === 401 && retry) {
        const refreshed = await refreshToken();
        if (refreshed) {
          return authFetch<T>(path, init, false);
        }
      }

      const data = await parseJson<T & ApiErrorShape>(res);
      if (!res.ok) {
        const message = data.message ?? "Request failed";
        setError(message);
        throw new Error(message);
      }

      return data as T;
    },
    [refreshToken],
  );

  const login = useCallback(
    async (payload: LoginPayload) => {
      clearError();
      const res = await fetch(buildUrl("/api/auth/login"), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await parseJson<AuthResponse & ApiErrorShape>(res);
      if (!res.ok || !data.user || !data.access_token) {
        const message = data.message ?? "Login failed";
        setError(message);
        throw new Error(message);
      }
      setUser(data.user);
      setToken(data.access_token);
      return data as AuthResponse;
    },
    [clearError, setToken],
  );

  const register = useCallback(
    async (payload: RegisterPayload) => {
      clearError();
      const res = await fetch(buildUrl("/api/auth/register"), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await parseJson<AuthResponse & ApiErrorShape>(res);
      if (!res.ok || !data.user || !data.access_token) {
        const message = data.message ?? "Registration failed";
        setError(message);
        throw new Error(message);
      }
      setUser(data.user);
      setToken(data.access_token);
      return data as AuthResponse;
    },
    [clearError, setToken],
  );

  const logout = useCallback(async () => {
    try {
      await fetch(buildUrl("/api/auth/logout"), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
    } finally {
      setUser(null);
      setToken(null);
    }
  }, [setToken]);

  const updateProfile = useCallback(
    async (payload: ProfilePayload) => {
      const data = await authFetch<{ user: AuthUser }>("/api/auth/profile", {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      setUser(data.user);
      return data.user;
    },
    [authFetch],
  );

  const changePassword = useCallback(
    async (payload: PasswordPayload) => {
      await authFetch("/api/auth/password", {
        method: "PUT",
        body: JSON.stringify(payload),
      });
    },
    [authFetch],
  );

  const fetchAddresses = useCallback(async () => {
    const data = await authFetch<{ addresses: Address[] }>(
      "/api/auth/addresses",
      {
        method: "GET",
      },
    );
    return data.addresses;
  }, [authFetch]);

  const createAddressRecord = useCallback(
    async (payload: AddressPayload) => {
      const data = await authFetch<{ address: Address }>(
        "/api/auth/addresses",
        {
          method: "POST",
          body: JSON.stringify(payload),
        },
      );
      return data.address;
    },
    [authFetch],
  );

  const updateAddressRecord = useCallback(
    async (addressId: number, payload: AddressPayload) => {
      const data = await authFetch<{ address: Address }>(
        `/api/auth/addresses/${addressId}`,
        {
          method: "PUT",
          body: JSON.stringify(payload),
        },
      );
      return data.address;
    },
    [authFetch],
  );

  const deleteAddressRecord = useCallback(
    async (addressId: number) => {
      await authFetch(`/api/auth/addresses/${addressId}`, {
        method: "DELETE",
      });
    },
    [authFetch],
  );

  const resendVerification = useCallback(async () => {
    const data = await authFetch<{
      verification_url?: string;
      verification_token?: string;
      already_verified?: boolean;
    }>("/api/auth/verify-email/resend", {
      method: "POST",
      body: JSON.stringify({}),
    });
    return data;
  }, [authFetch]);

  const forgotPassword = useCallback(async (email: string) => {
    const res = await fetch(buildUrl("/api/auth/forgot-password"), {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await parseJson<
      {
        message?: string;
        reset_url?: string;
        reset_token?: string;
      } & ApiErrorShape
    >(res);
    if (!res.ok) {
      const message = data.message ?? "Unable to start password reset";
      setError(message);
      throw new Error(message);
    }
    return {
      reset_url: data.reset_url,
      reset_token: data.reset_token,
    };
  }, []);

  const resetPassword = useCallback(
    async (payload: {
      token: string;
      password: string;
      confirm_password: string;
    }) => {
      const res = await fetch(buildUrl("/api/auth/reset-password"), {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await parseJson<ApiErrorShape>(res);
      if (!res.ok) {
        const message = data.message ?? "Unable to reset password";
        setError(message);
        throw new Error(message);
      }
    },
    [],
  );

  const deleteAccount = useCallback(
    async (password: string) => {
      await authFetch("/api/auth/account", {
        method: "DELETE",
        body: JSON.stringify({ password }),
      });
      setUser(null);
      setToken(null);
    },
    [authFetch, setToken],
  );

  useEffect(() => {
    let mounted = true;

    void (async () => {
      try {
        const res = await fetch(buildUrl("/api/auth/check"), {
          method: "GET",
          credentials: "include",
        });
        const data = await parseJson<AuthCheckResponse & ApiErrorShape>(res);

        if (mounted && res.ok && data.authenticated && data.user) {
          setUser(data.user);
          await refreshToken();
        }
      } finally {
        if (mounted) setIsInitializing(false);
      }
    })();

    return () => {
      mounted = false;
    };
  }, [refreshToken]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      accessToken,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === "ADMIN",
      isInitializing,
      error,
      login,
      register,
      logout,
      refreshToken,
      clearError,
      authFetch,
      updateProfile,
      changePassword,
      fetchAddresses,
      createAddress: createAddressRecord,
      updateAddress: updateAddressRecord,
      deleteAddress: deleteAddressRecord,
      resendVerification,
      forgotPassword,
      resetPassword,
      deleteAccount,
    }),
    [
      user,
      accessToken,
      isInitializing,
      error,
      login,
      register,
      logout,
      refreshToken,
      clearError,
      authFetch,
      updateProfile,
      changePassword,
      fetchAddresses,
      createAddressRecord,
      updateAddressRecord,
      deleteAddressRecord,
      resendVerification,
      forgotPassword,
      resetPassword,
      deleteAccount,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
