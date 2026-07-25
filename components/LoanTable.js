import Link from "next/link";
import Badge from "./Badge";
import { formatCurrency, formatDate, loanStatusStyles, fullName } from "@/lib/helpers";

export default function LoanTable({ loans }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-card">
      <table className="min-w-full divide-y divide-slate-100 text-sm">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-3">Customer</th>
            <th className="px-5 py-3">Loan Type</th>
            <th className="px-5 py-3">Amount</th>
            <th className="px-5 py-3">Applied</th>
            <th className="px-5 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {loans.map((l) => (
            <tr key={l.id} className="transition hover:bg-slate-50">
              <td className="px-5 py-3">
                <Link href={`/loans/${l.id}`} className="font-medium text-ink-900 hover:text-brand-700">
                  {l.customer ? fullName(l.customer) : "—"}
                </Link>
              </td>
              <td className="px-5 py-3 text-slate-600">{l.loanType}</td>
              <td className="px-5 py-3 font-medium text-ink-900">{formatCurrency(l.amountRequested)}</td>
              <td className="px-5 py-3 text-slate-500">{formatDate(l.dateApplied)}</td>
              <td className="px-5 py-3">
                <Badge className={loanStatusStyles(l.status)}>{l.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
