import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Users, UserRound, Phone, Calendar } from "lucide-react";
import { readCollection, findById } from "@/lib/db";
import { enrichCustomerList } from "@/lib/helpers";
import CustomerCard from "@/components/CustomerCard";
import EmptyState from "@/components/EmptyState";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const branch = await findById("branches", id);
  return { title: branch ? `${branch.name} | Branches` : "Branch Not Found" };
}

export default async function BranchDetailPage({ params }) {
  const { id } = await params;
  const branch = await findById("branches", id);
  if (!branch) notFound();

  const [customers, branches] = await Promise.all([
    readCollection("customers"),
    readCollection("branches"),
  ]);

  const branchCustomers = enrichCustomerList(
    customers.filter((c) => c.branchId === branch.id),
    { branches }
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/branches" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-700">
        <ArrowLeft className="h-4 w-4" /> Back to Branches
      </Link>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <span className="rounded-md bg-brand-50 px-2 py-1 text-xs font-semibold tracking-wide text-brand-700">
          {branch.code}
        </span>
        <h1 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-3xl">
          {branch.name}
        </h1>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{branch.address}</p>

        <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-100 pt-6 text-sm">
          <span className="flex items-center gap-2 text-ink-900">
            <Users className="h-4 w-4 text-brand-600" />
            <strong>{branchCustomers.length}</strong> customers
          </span>
          <span className="flex items-center gap-2 text-ink-900">
            <UserRound className="h-4 w-4 text-brand-600" /> Manager: {branch.manager}
          </span>
          <span className="flex items-center gap-2 text-ink-900">
            <Phone className="h-4 w-4 text-brand-600" /> {branch.phone}
          </span>
          <span className="flex items-center gap-2 text-ink-900">
            <Calendar className="h-4 w-4 text-brand-600" /> Established {branch.dateEstablished}
          </span>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-brand-600">
          Branch Customers
        </h2>
        {branchCustomers.length === 0 ? (
          <EmptyState title="No customers assigned yet" description="Register a customer under this branch to see them here." />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2">
            {branchCustomers.map((c) => (
              <CustomerCard key={c.id} customer={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
