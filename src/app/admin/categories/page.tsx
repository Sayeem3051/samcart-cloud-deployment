import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { categories } from "@/lib/products";

export default function AdminCategoriesPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AdminLayout title="Categories">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">Category management</h2>
              <p className="mt-2 text-sm text-muted">Catalog taxonomy shell (UI-only).</p>
            </div>
            <button className="rounded-xl2 bg-forest px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5">
              Create category
            </button>
          </div>

          <div className="overflow-hidden rounded-[1.25rem] border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-canvas">
                <tr className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Slug</th>
                  <th className="px-5 py-4">Description</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.slug} className="border-t border-line">
                    <td className="px-5 py-4 font-semibold text-ink">{category.title}</td>
                    <td className="px-5 py-4 font-mono text-xs text-muted">{category.slug}</td>
                    <td className="px-5 py-4 text-slate">{category.description}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </AdminLayout>
      <Footer />
    </main>
  );
}
