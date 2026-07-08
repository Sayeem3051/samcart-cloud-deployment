import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AdminLayout } from "@/components/admin/AdminLayout";

const customers = [
  { name: "Maya Chen", email: "maya@example.com", status: "Active", orders: 2 },
  { name: "Andre Malik", email: "andre@example.com", status: "Active", orders: 1 },
  { name: "Elena Kovacs", email: "elena@example.com", status: "Active", orders: 1 },
];

export default function AdminCustomersPage() {
  return (
    <main className="min-h-screen bg-canvas">
      <Header />
      <AdminLayout title="Customers">
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold tracking-[-0.04em] text-ink">Customer records</h2>
            <p className="mt-2 text-sm text-muted">Basic customer list (UI-only).</p>
          </div>

          <div className="overflow-hidden rounded-[1.25rem] border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-canvas">
                <tr className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">
                  <th className="px-5 py-4">Name</th>
                  <th className="px-5 py-4">Email</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Orders</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((customer) => (
                  <tr key={customer.email} className="border-t border-line">
                    <td className="px-5 py-4 font-semibold text-ink">{customer.name}</td>
                    <td className="px-5 py-4 text-slate">{customer.email}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-full border border-line bg-surface px-3 py-1 text-xs font-semibold text-slate">
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right font-semibold text-ink">{customer.orders}</td>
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
