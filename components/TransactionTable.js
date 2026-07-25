import Badge from "./Badge";
import { formatCurrency, formatDate, transactionTypeStyles, fullName } from "@/lib/helpers";

export default function TransactionTable({ records, showCustomer = true }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-card">
      <table className="min-w-full divide-y divide-slate-100 text-sm">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-3">Reference</th>
            <th className="px-5 py-3">Account</th>
            {showCustomer && <th className="px-5 py-3">Customer</th>}
            <th className="px-5 py-3">Type</th>
            <th className="px-5 py-3">Amount</th>
            <th className="px-5 py-3">Balance After</th>
            <th className="px-5 py-3">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {records.map((r) => (
            <tr key={r.id} className="transition hover:bg-slate-50">
              <td className="px-5 py-3 font-medium text-ink-900">{r.reference}</td>
              <td className="px-5 py-3 text-slate-600">{r.account?.accountNumber || "—"}</td>
              {showCustomer && (
                <td className="px-5 py-3 text-slate-600">{r.customer ? fullName(r.customer) : "—"}</td>
              )}
              <td className="px-5 py-3">
                <Badge className={transactionTypeStyles(r.type)}>{r.type}</Badge>
              </td>
              <td className="px-5 py-3 font-medium text-ink-900">{formatCurrency(r.amount)}</td>
              <td className="px-5 py-3 text-slate-600">{formatCurrency(r.balanceAfter)}</td>
              <td className="px-5 py-3 text-slate-500">{formatDate(r.date)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
