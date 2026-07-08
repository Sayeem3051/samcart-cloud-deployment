import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminLayout } from "@/components/admin/AdminLayout";

export default function AdminDiscountsPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AdminLayout title="Discounts">
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">Discounts & coupons</h2>
              <p className="mt-2 text-sm text-muted">Campaign tools shell (UI-only).</p>
            </div>
            <button className="rounded-xl2 bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
              Create discount
            </button>
          </div>

          <div className="rounded-[1.5rem] border border-line bg-canvas p-10">
            <p className="text-sm font-semibold text-ink">No discounts created</p>
            <p className="mt-2 text-sm text-muted">Add discount rules and scheduling here later.</p>
          </div>
        </div>
      </AdminLayout>
      <Footer />
    </main>
  );
}
