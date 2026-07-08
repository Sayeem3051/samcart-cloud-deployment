import { Suspense } from "react";
import AdminProductsClient from "./AdminProductsClient";

export const dynamic = "force-dynamic";

export default function AdminProductsPage() {
  // useSearchParams requires a Suspense boundary in App Router.
  return (
    <Suspense fallback={null}>
      <AdminProductsClient />
    </Suspense>
  );
}
