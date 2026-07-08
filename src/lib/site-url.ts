import { headers } from "next/headers";

/**
 * Returns an absolute origin suitable for server-side fetch() in Node.
 *
 * - In Vercel/most proxies, headers() includes x-forwarded-proto/host.
 * - In local dev, host is usually localhost:3000.
 */
export async function getRequestOrigin(): Promise<string> {
  const h = await headers();
  const proto = h.get("x-forwarded-proto") ?? "http";
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  return `${proto}://${host}`;
}
