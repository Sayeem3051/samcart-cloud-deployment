import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { adminMetrics, inventoryAlerts, recentAdminOrders } from "@/lib/admin/mock";

export default function AdminOverviewPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AdminLayout title="Overview">
        <div className="space-y-8">
          <div className="grid gap-4 md:grid-cols-4">
            {adminMetrics.map((metric) => (
              <div key={metric.label} className="rounded-[1.25rem] border border-line bg-canvas p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{metric.label}</p>
                <p className="mt-2 text-3xl font-semibold tracking-[-0.05em] text-ink">{metric.value}</p>
                <p className="mt-2 text-sm text-muted">{metric.note}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[1.5rem] border border-line bg-canvas p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-ink">Recent orders</p>
                  <p className="mt-1 text-sm text-muted">Operational view of the latest activity.</p>
                </div>
                <Link href="/admin/orders" className="text-sm font-semibold text-forest hover:underline">
                  Open
                </Link>
              </div>
              <div className="mt-6 overflow-hidden rounded-[1.25rem] border border-line bg-surface">
                <table className="w-full text-left text-sm">
                  <thead className="bg-canvas">
                    <tr className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                      <th className="px-5 py-4">Order</th>
                      <th className="px-5 py-4">Customer</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4 text-right">Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentAdminOrders.map((order) => (
                      <tr key={order.id} className="border-t border-line">
                        <td className="px-5 py-4 font-mono text-ink">{order.id}</td>
                        <td className="px-5 py-4 text-slate">{order.customer}</td>
                        <td className="px-5 py-4">
                          <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-slate">
                            {order.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right font-semibold text-ink">{order.total}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-line bg-canvas p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-ink">Inventory alerts</p>
                  <p className="mt-1 text-sm text-muted">Items requiring attention.</p>
                </div>
                <Link href="/admin/inventory" className="text-sm font-semibold text-forest hover:underline">
                  Open
                </Link>
              </div>
              <div className="mt-6 space-y-3">
                {inventoryAlerts.map((alert) => (
                  <div key={alert.title} className="rounded-[1.25rem] border border-line bg-surface p-5">
                    <p className="text-sm font-semibold text-ink">{alert.title}</p>
                    <p className="mt-1 text-sm text-muted">{alert.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-line bg-canvas p-6">
            <p className="text-sm font-semibold text-ink">Admin notes</p>
            <p className="mt-2 text-sm leading-6 text-muted">
              This admin area is a shell for future CRUD, analytics, moderation, and reporting. It is styled to stay aligned with the premium SamCart system while supporting denser operational UI.
            </p>
          </div>
        </div>
      </AdminLayout>
      <Footer />
    </main>
  );
}
