import { notFound } from "next/navigation";
import { readCollection, findById } from "@/lib/db";
import PageHeader from "@/components/PageHeader";
import AccountForm from "@/components/AccountForm";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const account = await findById("accounts", id);
  return { title: account ? `Edit ${account.accountNumber} | Poly Unwana Microfinance Bank` : "Account Not Found" };
}

export default async function EditAccountPage({ params }) {
  const { id } = await params;
  const account = await findById("accounts", id);
  if (!account) notFound();

  const [customers, branches] = await Promise.all([
    readCollection("customers"),
    readCollection("branches"),
  ]);

  return (
    <div>
      <PageHeader
        eyebrow="Accounts"
        title={`Edit Account ${account.accountNumber}`}
        description="Update this account's balance, status or interest rate."
      />
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <AccountForm account={account} customers={customers} branches={branches} />
        </div>
      </div>
    </div>
  );
}
