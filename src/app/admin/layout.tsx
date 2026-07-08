import { requireServerAdmin } from "@/lib/auth/server";

export default async function AdminRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireServerAdmin();
  return children;
}
