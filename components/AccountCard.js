import Link from "next/link";
import { Wallet, User, Building2, Percent } from "lucide-react";
import Badge from "./Badge";
import { formatCurrency, accountStatusStyles, fullName } from "@/lib/helpers";

export default function AccountCard({ account }) {
  return (
    <Link
      href={`/accounts/${account.id}`}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white">
            <Wallet className="h-5 w-5" />
          </span>
          <div>
            <p className="font-display text-base font-semibold text-ink-900 group-hover:text-brand-700">
              {account.accountType}
            </p>
            <p className="text-sm text-slate-500">{account.accountNumber}</p>
          </div>
        </div>
        <Badge className={accountStatusStyles(account.status)}>{account.status}</Badge>
      </div>

      <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-sm text-slate-500">
        <p className="flex items-center gap-2 truncate">
          <User className="h-3.5 w-3.5 shrink-0" /> {account.customer ? fullName(account.customer) : "—"}
        </p>
        <p className="flex items-center gap-2">
          <Building2 className="h-3.5 w-3.5 shrink-0" /> {account.branch?.name || "—"}
        </p>
        <p className="flex items-center gap-2">
          <Percent className="h-3.5 w-3.5 shrink-0" /> {account.interestRate}% p.a.
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs font-medium uppercase tracking-wide text-slate-400">Balance</span>
        <span className="font-display text-base font-semibold text-brand-700">
          {formatCurrency(account.balance)}
        </span>
      </div>
    </Link>
  );
}
