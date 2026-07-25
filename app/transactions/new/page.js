import { readCollection } from "@/lib/db";
import { enrichAccountList } from "@/lib/helpers";
import PageHeader from "@/components/PageHeader";
import TransactionForm from "@/components/TransactionForm";

export const metadata = { title: "Post Transaction | Poly Unwana Microfinance Bank" };

export default async function NewTransactionPage() {
  const [accounts, customers, branches] = await Promise.all([
    readCollection("accounts"),
    readCollection("customers"),
    readCollection("branches"),
  ]);

  const activeAccounts = enrichAccountList(
    accounts.filter((a) => a.status === "Active"),
    { customers, branches }
  );

  return (
    <div>
      <PageHeader
        eyebrow="Ledger"
        title="Post a Transaction"
        description="Record a deposit or withdrawal. The account balance updates automatically."
      />
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <TransactionForm accounts={activeAccounts} />
        </div>
      </div>
    </div>
  );
}
