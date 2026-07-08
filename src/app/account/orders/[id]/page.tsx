import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AccountLayout } from "@/components/account/AccountLayout";
import { OrderTimeline } from "@/components/orders/OrderTimeline";
import { findOrder, orders } from "@/lib/orders";

export function generateStaticParams() {
  return orders.map((order) => ({ id: order.id }));
}

type Props = {
  params: Promise<{ id: string }>;
};

export default async function OrderDetailsPage({ params }: Props) {
  const { id } = await params;
  const order = findOrder(id);

  if (!order) notFound();

  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AccountLayout title="Order details">
        <div className="space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Order</p>
              <p className="mt-2 font-mono text-sm text-ink">{order.id}</p>
              <p className="mt-2 text-sm text-muted">Destination: {order.destination}</p>
            </div>
            <div className="text-right">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">Status</p>
              <p className="mt-2 text-sm font-semibold text-ink">{order.status}</p>
              <p className="mt-2 text-sm text-muted">Carrier: {order.carrier}</p>
            </div>
          </div>

          <div className="grid gap-4 rounded-[1.25rem] border border-line bg-canvas p-5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-muted">Tracking code</span>
              <span className="font-mono text-ink">{order.trackingCode}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Order date</span>
              <span className="text-ink">{order.date}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted">Total</span>
              <span className="font-semibold text-ink">${order.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-line bg-surface p-6">
            <p className="text-sm font-semibold text-ink">Timeline</p>
            <div className="mt-6">
              <OrderTimeline items={order.timeline} />
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/order-tracking"
              className="rounded-xl2 border border-line px-4 py-2 text-sm font-semibold text-slate transition hover:border-forest hover:text-forest"
            >
              Open public tracking
            </Link>
            <Link
              href="/account/orders"
              className="rounded-xl2 bg-forest px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5"
            >
              Back to orders
            </Link>
          </div>
        </div>
      </AccountLayout>
      <Footer />
    </main>
  );
}
