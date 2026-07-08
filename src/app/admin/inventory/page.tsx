import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { inventoryAlerts } from "@/lib/admin/mock";

export default function AdminInventoryPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AdminLayout title="Inventory">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">Inventory management</h2>
            <p className="mt-2 text-sm text-muted">Alerts and stock operations (UI-only).</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {inventoryAlerts.map((alert) => (
              <div key={alert.title} className="rounded-[1.25rem] border border-line bg-canvas p-6">
                <p className="text-sm font-semibold text-ink">{alert.title}</p>
                <p className="mt-2 text-sm text-muted">{alert.detail}</p>
                <div className="mt-5 flex gap-2">
                  <button className="rounded-xl2 border border-line px-4 py-2 text-xs font-semibold text-slate transition hover:border-forest hover:text-forest">
                    Update stock
                  </button>
                  <button className="rounded-xl2 border border-line px-4 py-2 text-xs font-semibold text-slate transition hover:border-forest hover:text-forest">
                    View product
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </AdminLayout>
      <Footer />
    </main>
  );
}
