import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Banknote, Percent, CalendarClock, UserRound, FileText } from "lucide-react";
import { readCollection, findById } from "@/lib/db";
import { enrichLoan, formatCurrency, formatDate, loanStatusStyles, fullName } from "@/lib/helpers";
import Badge from "@/components/Badge";
import LoanStatusActions from "@/components/LoanStatusActions";
import DeleteButton from "@/components/DeleteButton";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const loan = await findById("loans", id);
  return { title: loan ? `Loan ${loan.id} | Loans` : "Loan Not Found" };
}

export default async function LoanDetailPage({ params }) {
  const { id } = await params;
  const loan = await findById("loans", id);
  if (!loan) notFound();

  const [customers, accounts] = await Promise.all([
    readCollection("customers"),
    readCollection("accounts"),
  ]);

  const enriched = enrichLoan(loan, { customers, accounts });

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/loans" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-700">
        <ArrowLeft className="h-4 w-4" /> Back to Loans
      </Link>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
              Loan {enriched.id}
            </p>
            <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight text-ink-900">
              {enriched.customer ? fullName(enriched.customer) : "—"}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {enriched.loanType} Loan &middot; {enriched.tenureMonths} months
            </p>
          </div>
          <Badge className={loanStatusStyles(enriched.status)}>{enriched.status}</Badge>
        </div>

        <div className="mt-8 grid gap-4 border-t border-slate-100 pt-8 sm:grid-cols-2">
          <p className="flex items-center gap-2.5 text-sm text-ink-900">
            <Banknote className="h-4 w-4 text-brand-600" /> Amount Requested: {formatCurrency(enriched.amountRequested)}
          </p>
          <p className="flex items-center gap-2.5 text-sm text-ink-900">
            <Percent className="h-4 w-4 text-brand-600" /> Interest Rate: {enriched.interestRate}% p.a.
          </p>
          <p className="flex items-center gap-2.5 text-sm text-ink-900">
            <CalendarClock className="h-4 w-4 text-brand-600" /> Date Applied: {formatDate(enriched.dateApplied)}
          </p>
          <p className="flex items-center gap-2.5 text-sm text-ink-900">
            <Banknote className="h-4 w-4 text-brand-600" /> Disbursement Account: {enriched.account?.accountNumber || "—"}
          </p>
          <p className="flex items-center gap-2.5 text-sm text-ink-900">
            <UserRound className="h-4 w-4 text-brand-600" /> Guarantor: {enriched.guarantorName || "—"}
          </p>
          <p className="flex items-start gap-2.5 text-sm text-ink-900 sm:col-span-2">
            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" /> Purpose: {enriched.purpose || "—"}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
          <LoanStatusActions loanId={enriched.id} currentStatus={enriched.status} />
          <DeleteButton
            endpoint={`/api/loans/${enriched.id}`}
            redirectTo="/loans"
            label={`loan ${enriched.id}`}
            buttonText="Delete Application"
          />
        </div>

        {enriched.status === "Disbursed" && (
          <p className="mt-4 text-xs text-emerald-700">
            This loan has been disbursed — {formatCurrency(enriched.amountRequested)} was automatically credited to the linked account.
          </p>
        )}
      </div>
    </div>
  );
}
