import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminLayout } from "@/components/admin/AdminLayout";

const queue = [
  {
    product: "NVIDIA GeForce RTX 4090 Founders Edition",
    rating: 5,
    status: "Pending",
    snippet: "The performance uplift is unreal. Build quality feels premium.",
  },
  {
    product: "Samsung 990 PRO NVMe M.2 SSD 2TB",
    rating: 4,
    status: "Approved",
    snippet: "Fast, stable, and runs cool with a proper heatsink.",
  },
];

export default function AdminReviewsPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AdminLayout title="Reviews">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">Review moderation</h2>
            <p className="mt-2 text-sm text-muted">Queue shell (UI-only).</p>
          </div>

          <div className="grid gap-4">
            {queue.map((review) => (
              <div key={review.product} className="rounded-[1.25rem] border border-line bg-canvas p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-ink">{review.product}</p>
                    <p className="mt-2 text-sm text-slate">{review.snippet}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-ink">{"★".repeat(review.rating)}</p>
                    <p className="mt-2 inline-flex rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-slate">
                      {review.status}
                    </p>
                  </div>
                </div>
                <div className="mt-5 flex gap-2">
                  <button className="rounded-xl2 border border-line px-4 py-2 text-xs font-semibold text-slate transition hover:border-forest hover:text-forest">Approve</button>
                  <button className="rounded-xl2 border border-line px-4 py-2 text-xs font-semibold text-slate transition hover:border-forest hover:text-forest">Hide</button>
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
