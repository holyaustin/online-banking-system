import Link from "next/link";
import Badge from "./Badge";
import { formatCurrency, accountStatusStyles, fullName } from "@/lib/helpers";

export default function AccountTable({ accounts, showCustomer = true }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-card">
      <table className="min-w-full divide-y divide-slate-100 text-sm">
        <thead className="bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            <th className="px-5 py-3">Account No.</th>
            <th className="px-5 py-3">Type</th>
            {showCustomer && <th className="px-5 py-3">Customer</th>}
            <th className="px-5 py-3">Balance</th>
            <th className="px-5 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {accounts.map((a) => (
            <tr key={a.id} className="transition hover:bg-slate-50">
              <td className="px-5 py-3">
                <Link href={`/accounts/${a.id}`} className="font-medium text-ink-900 hover:text-brand-700">
                  {a.accountNumber}
                </Link>
              </td>
              <td className="px-5 py-3 text-slate-600">{a.accountType}</td>
              {showCustomer && (
                <td className="px-5 py-3 text-slate-600">{a.customer ? fullName(a.customer) : "—"}</td>
              )}
              <td className="px-5 py-3 font-medium text-ink-900">{formatCurrency(a.balance)}</td>
              <td className="px-5 py-3">
                <Badge className={accountStatusStyles(a.status)}>{a.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
