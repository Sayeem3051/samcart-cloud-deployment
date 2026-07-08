import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AccountLayout } from "@/components/account/AccountLayout";
import { orders } from "@/lib/orders";

export default function AccountOrdersPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AccountLayout title="Orders">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">
              Order history
            </h2>
            <p className="mt-2 text-sm text-muted">
              A UI-only list of recent orders.
            </p>
          </div>

          <div className="overflow-hidden rounded-[1.25rem] border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-canvas">
                <tr className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                  <th className="px-5 py-4">Order</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Total</th>
                  <th className="px-5 py-4" />
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-t border-line">
                    <td className="px-5 py-4 font-mono text-ink">{order.id}</td>
                    <td className="px-5 py-4 text-slate">{order.date}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-slate">
                        {order.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right font-semibold text-ink">
                      ${order.total.toFixed(2)}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        href={`/account/orders/${order.id}`}
                        className="text-sm font-semibold text-forest hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-[1.25rem] border border-line bg-canvas p-6">
            <p className="text-sm font-semibold text-ink">
              Need shipment tracking?
            </p>
            <p className="mt-2 text-sm text-muted">
              Use the public tracker if you have an order reference.
            </p>
            <Link
              href="/order-tracking"
              className="mt-4 inline-flex rounded-xl2 border border-line px-4 py-2 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
            >
              Go to order tracking
            </Link>
          </div>
        </div>
      </AccountLayout>
      <Footer />
    </main>
  );
}
