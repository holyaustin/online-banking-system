import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { readCollection } from "@/lib/db";
import { enrichAccountList } from "@/lib/helpers";
import PageHeader from "@/components/PageHeader";
import AccountCard from "@/components/AccountCard";
import EmptyState from "@/components/EmptyState";

export const metadata = { title: "Accounts | Poly Unwana Microfinance Bank" };

const ACCOUNT_TYPES = ["Savings", "Current", "Fixed Deposit", "Target Savings"];
const STATUSES = ["Active", "Dormant", "Suspended", "Closed"];

export default async function AccountsPage({ searchParams }) {
  const params = await searchParams;
  const typeFilter = params?.type || "";
  const statusFilter = params?.status || "";

  const [accounts, customers, branches] = await Promise.all([
    readCollection("accounts"),
    readCollection("customers"),
    readCollection("branches"),
  ]);

  let filtered = enrichAccountList(accounts, { customers, branches });
  if (typeFilter) filtered = filtered.filter((a) => a.accountType === typeFilter);
  if (statusFilter) filtered = filtered.filter((a) => a.status === statusFilter);

  return (
    <div>
      <PageHeader
        eyebrow="Accounts"
        title="Bank Accounts"
        description="Every savings, current, fixed deposit and target savings account held at the bank."
        action={
          <Link
            href="/accounts/new"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
          >
            <PlusCircle className="h-4 w-4" /> Open Account
          </Link>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Type:</span>
          <Link href="/accounts" className={`rounded-lg px-3 py-1.5 text-sm font-medium ${!typeFilter && !statusFilter ? "bg-brand-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
            All
          </Link>
          {ACCOUNT_TYPES.map((t) => (
            <Link key={t} href={`/accounts?type=${encodeURIComponent(t)}`} className={`rounded-lg px-3 py-1.5 text-sm font-medium ${typeFilter === t ? "bg-brand-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
              {t}
            </Link>
          ))}
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">Status:</span>
          {STATUSES.map((s) => (
            <Link key={s} href={`/accounts?status=${s}`} className={`rounded-lg px-3 py-1.5 text-sm font-medium ${statusFilter === s ? "bg-brand-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
              {s}
            </Link>
          ))}
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Showing <span className="font-semibold text-ink-900">{filtered.length}</span> of{" "}
          {accounts.length} accounts
        </p>

        {filtered.length === 0 ? (
          <div className="mt-6">
            <EmptyState title="No matching accounts" description="Try a different filter or open a new account." />
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <AccountCard key={a.id} account={a} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
