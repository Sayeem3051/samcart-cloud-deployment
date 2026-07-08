import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminLayout } from "@/components/admin/AdminLayout";

export default function AdminAnalyticsPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AdminLayout title="Sales analytics">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">Analytics</h2>
            <p className="mt-2 text-sm text-muted">Charting and reporting shell (UI-only).</p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[1.25rem] border border-line bg-canvas p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Revenue</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-ink">[revenue]</p>
              <p className="mt-2 text-sm text-muted">Add real data integration later.</p>
            </div>
            <div className="rounded-[1.25rem] border border-line bg-canvas p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Orders</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-ink">[orders]</p>
              <p className="mt-2 text-sm text-muted">No invented metrics.</p>
            </div>
            <div className="rounded-[1.25rem] border border-line bg-canvas p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Conversion</p>
              <p className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-ink">[conversion]</p>
              <p className="mt-2 text-sm text-muted">Hook into real telemetry later.</p>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-line bg-canvas p-10">
            <p className="text-sm font-semibold text-ink">Charts placeholder</p>
            <p className="mt-2 text-sm text-muted">
              Add line/area charts here once real data exists. Keep visuals restrained and scan-friendly.
            </p>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="h-40 rounded-[1.25rem] border border-line bg-surface" />
              <div className="h-40 rounded-[1.25rem] border border-line bg-surface" />
            </div>
          </div>
        </div>
      </AdminLayout>
      <Footer />
    </main>
  );
}
