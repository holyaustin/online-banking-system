import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { readCollection } from "@/lib/db";
import { enrichLoanList } from "@/lib/helpers";
import PageHeader from "@/components/PageHeader";
import LoanTable from "@/components/LoanTable";
import EmptyState from "@/components/EmptyState";

export const metadata = { title: "Loans | Poly Unwana Microfinance Bank" };

const STATUSES = ["Pending", "Approved", "Disbursed", "Repaid", "Rejected"];

export default async function LoansPage({ searchParams }) {
  const params = await searchParams;
  const statusFilter = params?.status || "";

  const [loans, customers, accounts] = await Promise.all([
    readCollection("loans"),
    readCollection("customers"),
    readCollection("accounts"),
  ]);

  let filtered = enrichLoanList(loans, { customers, accounts });
  if (statusFilter) filtered = filtered.filter((l) => l.status === statusFilter);
  filtered = [...filtered].sort((a, b) => new Date(b.dateApplied) - new Date(a.dateApplied));

  return (
    <div>
      <PageHeader
        eyebrow="Credit"
        title="Loans"
        description="Loan applications from request through approval, disbursement and repayment."
        action={
          <Link
            href="/loans/new"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
          >
            <PlusCircle className="h-4 w-4" /> New Application
          </Link>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/loans"
            className={`rounded-lg px-3 py-2 text-sm font-medium ${!statusFilter ? "bg-brand-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}
          >
            All
          </Link>
          {STATUSES.map((s) => (
            <Link
              key={s}
              href={`/loans?status=${s}`}
              className={`rounded-lg px-3 py-2 text-sm font-medium ${statusFilter === s ? "bg-brand-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}
            >
              {s}
            </Link>
          ))}
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Showing <span className="font-semibold text-ink-900">{filtered.length}</span> of{" "}
          {loans.length} loan applications
        </p>

        <div className="mt-6">
          {filtered.length === 0 ? (
            <EmptyState title="No loan applications found" description="Try a different status filter or submit a new application." />
          ) : (
            <LoanTable loans={filtered} />
          )}
        </div>
      </div>
    </div>
  );
}
