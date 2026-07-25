import Link from "next/link";
import { UserPlus } from "lucide-react";
import { readCollection } from "@/lib/db";
import { enrichCustomerList } from "@/lib/helpers";
import PageHeader from "@/components/PageHeader";
import CustomerFilters from "@/components/CustomerFilters";
import CustomerCard from "@/components/CustomerCard";
import EmptyState from "@/components/EmptyState";

export const metadata = { title: "Customers | Poly Unwana Microfinance Bank" };

export default async function CustomersPage({ searchParams }) {
  const params = await searchParams;
  const q = (params?.q || "").toLowerCase().trim();
  const branchFilter = params?.branch || "";
  const statusFilter = params?.status || "";

  const [customers, branches] = await Promise.all([
    readCollection("customers"),
    readCollection("branches"),
  ]);

  let filtered = enrichCustomerList(customers, { branches });

  if (q) {
    filtered = filtered.filter((c) => {
      const haystack = `${c.firstName} ${c.lastName} ${c.customerNo} ${c.email} ${c.phone}`.toLowerCase();
      return haystack.includes(q);
    });
  }
  if (branchFilter) filtered = filtered.filter((c) => c.branchId === branchFilter);
  if (statusFilter) filtered = filtered.filter((c) => c.status === statusFilter);

  return (
    <div>
      <PageHeader
        eyebrow="Customer Relationship"
        title="Customers"
        description="Search and manage every registered customer of the bank across all branches."
        action={
          <Link
            href="/customers/new"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
          >
            <UserPlus className="h-4 w-4" /> Register Customer
          </Link>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <CustomerFilters branches={branches} statuses={["Active", "Dormant", "Suspended"]} />

        <p className="mt-6 text-sm text-slate-500">
          Showing <span className="font-semibold text-ink-900">{filtered.length}</span> of{" "}
          {customers.length} customers
        </p>

        {filtered.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              title="No matching customers"
              description="Try a different search term or clear the filters above."
            />
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => (
              <CustomerCard key={c.id} customer={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
