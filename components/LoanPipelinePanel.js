import Link from "next/link";
import { HandCoins } from "lucide-react";
import Badge from "./Badge";
import { formatCurrency, loanStatusStyles, fullName } from "@/lib/helpers";

export default function LoanPipelinePanel({ loans }) {
  const pending = loans
    .filter((l) => l.status === "Pending" || l.status === "Approved")
    .sort((a, b) => new Date(b.dateApplied) - new Date(a.dateApplied));

  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-card">
      <div className="flex items-center gap-2 border-b border-slate-100 px-5 py-4">
        <HandCoins className="h-[18px] w-[18px] text-brand-600" />
        <h2 className="font-display text-sm font-semibold text-ink-900">
          Loan Pipeline
        </h2>
      </div>
      {pending.length === 0 ? (
        <p className="px-5 py-6 text-sm text-slate-500">
          No loans awaiting approval or disbursement.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {pending.slice(0, 6).map((l) => (
            <li key={l.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
              <Link href={`/loans/${l.id}`} className="min-w-0">
                <p className="truncate font-medium text-ink-900 hover:text-brand-700">
                  {l.customer ? fullName(l.customer) : "—"}
                </p>
                <p className="text-xs text-slate-500">{formatCurrency(l.amountRequested)} · {l.loanType}</p>
              </Link>
              <Badge className={loanStatusStyles(l.status)}>{l.status}</Badge>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
