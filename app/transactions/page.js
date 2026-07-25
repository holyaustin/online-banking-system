import Link from "next/link";
import { Send } from "lucide-react";
import { readCollection } from "@/lib/db";
import { enrichTransactionList } from "@/lib/helpers";
import PageHeader from "@/components/PageHeader";
import TransactionTable from "@/components/TransactionTable";
import EmptyState from "@/components/EmptyState";

export const metadata = { title: "Transactions | Poly Unwana Microfinance Bank" };

export default async function TransactionsPage({ searchParams }) {
  const params = await searchParams;
  const typeFilter = params?.type || "";

  const [transactions, accounts, customers] = await Promise.all([
    readCollection("transactions"),
    readCollection("accounts"),
    readCollection("customers"),
  ]);

  let records = enrichTransactionList(transactions, { accounts, customers });
  if (typeFilter) records = records.filter((r) => r.type === typeFilter);
  records = [...records].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div>
      <PageHeader
        eyebrow="Ledger"
        title="Transactions"
        description="Every deposit and withdrawal posted across all customer accounts, automatically reconciled against account balances."
        action={
          <Link
            href="/transactions/new"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
          >
            <Send className="h-4 w-4" /> Post Transaction
          </Link>
        }
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/transactions"
            className={`rounded-lg px-3 py-2 text-sm font-medium ${!typeFilter ? "bg-brand-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}
          >
            All
          </Link>
          <Link
            href="/transactions?type=Deposit"
            className={`rounded-lg px-3 py-2 text-sm font-medium ${typeFilter === "Deposit" ? "bg-brand-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}
          >
            Deposits
          </Link>
          <Link
            href="/transactions?type=Withdrawal"
            className={`rounded-lg px-3 py-2 text-sm font-medium ${typeFilter === "Withdrawal" ? "bg-brand-600 text-white" : "border border-slate-200 text-slate-600 hover:bg-slate-50"}`}
          >
            Withdrawals
          </Link>
        </div>

        <p className="mt-4 text-sm text-slate-500">
          Showing <span className="font-semibold text-ink-900">{records.length}</span> of{" "}
          {transactions.length} transactions
        </p>

        <div className="mt-6">
          {records.length === 0 ? (
            <EmptyState title="No transactions found" description="Try a different filter or post a new transaction." />
          ) : (
            <TransactionTable records={records} />
          )}
        </div>
      </div>
    </div>
  );
}
