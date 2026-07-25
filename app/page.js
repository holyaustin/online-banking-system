import Link from "next/link";
import { Users, Wallet, Landmark, HandCoins, ArrowRight, Send } from "lucide-react";
import { readCollection } from "@/lib/db";
import { formatCurrency, enrichTransactionList, enrichLoanList } from "@/lib/helpers";
import StatCard from "@/components/StatCard";
import LoanPipelinePanel from "@/components/LoanPipelinePanel";
import TransactionTable from "@/components/TransactionTable";

export default async function DashboardPage() {
  const [customers, accounts, branches, transactions, loans] = await Promise.all([
    readCollection("customers"),
    readCollection("accounts"),
    readCollection("branches"),
    readCollection("transactions"),
    readCollection("loans"),
  ]);

  const totalDeposits = accounts.reduce((sum, a) => sum + a.balance, 0);
  const activeLoans = loans.filter((l) => l.status === "Disbursed").length;

  const recentTransactions = enrichTransactionList(
    [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 6),
    { accounts, customers }
  );
  const enrichedLoans = enrichLoanList(loans, { customers, accounts });

  return (
    <div>
      <section className="relative overflow-hidden border-b border-black/5 bg-ink-900">
        <div className="absolute inset-0 bg-grid-faint bg-[size:32px_32px] opacity-40" />
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
            Poly Unwana Microfinance Bank, Afikpo
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Every customer, account and transaction in one banking record.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            The Online Banking System replaces paper ledgers with a
            centralised platform for customer accounts, deposits,
            withdrawals and loan processing across every branch.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/customers"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
            >
              View Customers <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/transactions/new"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <Send className="h-4 w-4" /> Post a Transaction
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label="Total Customers" value={customers.length} icon={Users} />
          <StatCard label="Total Accounts" value={accounts.length} icon={Wallet} accent="text-brand-600" />
          <StatCard label="Total Deposits" value={formatCurrency(totalDeposits)} icon={Landmark} accent="text-emerald-600" />
          <StatCard label="Active Loans" value={activeLoans} icon={HandCoins} accent="text-amber-600" />
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-600">
                Recent Transactions
              </h2>
              <Link href="/transactions" className="text-xs font-medium text-brand-600 hover:underline">
                View all
              </Link>
            </div>
            <div className="mt-4">
              <TransactionTable records={recentTransactions} />
            </div>
          </div>

          <LoanPipelinePanel loans={enrichedLoans} />
        </div>
      </section>
    </div>
  );
}
