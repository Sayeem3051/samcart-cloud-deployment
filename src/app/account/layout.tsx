import { requireServerUser } from "@/lib/auth/server";

export default async function AccountRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireServerUser();
  return children;
}
