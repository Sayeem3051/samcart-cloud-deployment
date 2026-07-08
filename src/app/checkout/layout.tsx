import { requireServerUser } from "@/lib/auth/server";

export default async function CheckoutRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireServerUser();
  return children;
}
