import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminLayout } from "@/components/admin/AdminLayout";

export default function AdminReportsPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AdminLayout title="Reports">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">Reports</h2>
            <p className="mt-2 text-sm text-muted">Export and saved report shell (UI-only).</p>
          </div>

          <div className="rounded-[1.5rem] border border-line bg-canvas p-10">
            <p className="text-sm font-semibold text-ink">Report library</p>
            <p className="mt-2 text-sm text-muted">
              Generate exports and store report snapshots here later.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-[1.25rem] border border-line bg-surface p-6">
                <p className="text-sm font-semibold text-ink">Inventory report</p>
                <p className="mt-2 text-sm text-muted">SKU, stock levels, and thresholds.</p>
              </div>
              <div className="rounded-[1.25rem] border border-line bg-surface p-6">
                <p className="text-sm font-semibold text-ink">Order report</p>
                <p className="mt-2 text-sm text-muted">Order status, totals, and destinations.</p>
              </div>
            </div>
          </div>
        </div>
      </AdminLayout>
      <Footer />
    </main>
  );
}
