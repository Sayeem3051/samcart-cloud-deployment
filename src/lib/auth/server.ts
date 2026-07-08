import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { AUTH_API_BASE_URL } from "@/lib/auth/config";
import type { AuthCheckResponse, AuthUser } from "@/lib/auth/types";

async function fetchAuthCheck(): Promise<AuthCheckResponse> {
  const incomingHeaders = await headers();
  const cookie = incomingHeaders.get("cookie") ?? "";

  try {
    const res = await fetch(`${AUTH_API_BASE_URL}/api/auth/check`, {
      method: "GET",
      headers: cookie ? { cookie } : {},
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        success: false,
        message: "Unauthenticated",
        authenticated: false,
        user: null,
      };
    }

    return (await res.json()) as AuthCheckResponse;
  } catch {
    return {
      success: false,
      message: "Auth service unavailable",
      authenticated: false,
      user: null,
    };
  }
}

export async function requireServerUser(): Promise<AuthUser> {
  const session = await fetchAuthCheck();
  if (!session.authenticated || !session.user) {
    redirect("/login");
  }
  return session.user;
}

export async function requireServerAdmin(): Promise<AuthUser> {
  const user = await requireServerUser();
  if (user.role !== "ADMIN") {
    redirect("/account");
  }
  return user;
}

export async function getServerAuthUser(): Promise<AuthUser | null> {
  const session = await fetchAuthCheck();
  return session.authenticated ? session.user : null;
}
