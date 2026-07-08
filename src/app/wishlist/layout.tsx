import { requireServerUser } from "@/lib/auth/server";

export default async function WishlistRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireServerUser();
  return children;
}
