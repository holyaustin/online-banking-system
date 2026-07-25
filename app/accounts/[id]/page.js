import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Pencil, Wallet, User, Building2, Percent, CalendarClock, Send } from "lucide-react";
import { readCollection, findById } from "@/lib/db";
import {
  enrichAccount,
  enrichTransactionList,
  formatCurrency,
  formatDate,
  accountStatusStyles,
  fullName,
} from "@/lib/helpers";
import Badge from "@/components/Badge";
import DeleteButton from "@/components/DeleteButton";
import TransactionTable from "@/components/TransactionTable";
import EmptyState from "@/components/EmptyState";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const account = await findById("accounts", id);
  return { title: account ? `${account.accountNumber} | Accounts` : "Account Not Found" };
}

export default async function AccountDetailPage({ params }) {
  const { id } = await params;
  const account = await findById("accounts", id);
  if (!account) notFound();

  const [customers, branches, transactions] = await Promise.all([
    readCollection("customers"),
    readCollection("branches"),
    readCollection("transactions"),
  ]);

  const enriched = enrichAccount(account, { customers, branches });
  const accountTransactions = enrichTransactionList(
    transactions.filter((t) => t.accountId === account.id),
    { accounts: [account], customers }
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/accounts" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-700">
        <ArrowLeft className="h-4 w-4" /> Back to Accounts
      </Link>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-700 text-white">
              <Wallet className="h-7 w-7" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-900">
                {enriched.accountNumber}
              </h1>
              <p className="mt-1 text-sm font-medium text-brand-700">{enriched.accountType} Account</p>
              <p className="text-sm text-slate-500">
                {enriched.customer ? fullName(enriched.customer) : "—"}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <Badge className={accountStatusStyles(enriched.status)}>{enriched.status}</Badge>
            <span className="font-display text-xl font-semibold text-brand-700">
              {formatCurrency(enriched.balance)}
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-t border-slate-100 pt-8 sm:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Account Details
            </h2>
            <p className="flex items-center gap-2.5 text-sm text-ink-900">
              <User className="h-4 w-4 text-brand-600" />
              {enriched.customer ? (
                <Link href={`/customers/${enriched.customer.id}`} className="hover:text-brand-700 hover:underline">
                  {fullName(enriched.customer)}
                </Link>
              ) : "—"}
            </p>
            <p className="flex items-center gap-2.5 text-sm text-ink-900">
              <Building2 className="h-4 w-4 text-brand-600" /> {enriched.branch?.name || "—"}
            </p>
            <p className="flex items-center gap-2.5 text-sm text-ink-900">
              <Percent className="h-4 w-4 text-brand-600" /> Interest Rate: {enriched.interestRate}% p.a.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Timeline
            </h2>
            <p className="flex items-center gap-2.5 text-sm text-ink-900">
              <CalendarClock className="h-4 w-4 text-brand-600" /> Opened {formatDate(enriched.dateOpened)}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
          <Link
            href="/transactions/new"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-emerald-700"
          >
            <Send className="h-4 w-4" /> Post Transaction
          </Link>
          <Link
            href={`/accounts/${enriched.id}/edit`}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
          >
            <Pencil className="h-4 w-4" /> Edit Account
          </Link>
          <DeleteButton
            endpoint={`/api/accounts/${enriched.id}`}
            redirectTo="/accounts"
            label={enriched.accountNumber}
            buttonText="Delete Account"
          />
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-brand-600">
          Transaction History
        </h2>
        {accountTransactions.length === 0 ? (
          <EmptyState title="No transactions yet" description="Deposits and withdrawals on this account will appear here." />
        ) : (
          <TransactionTable records={accountTransactions} showCustomer={false} />
        )}
      </div>
    </div>
  );
}
