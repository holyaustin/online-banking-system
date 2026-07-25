import { readCollection } from "@/lib/db";
import PageHeader from "@/components/PageHeader";
import AccountForm from "@/components/AccountForm";

export const metadata = { title: "Open Account | Poly Unwana Microfinance Bank" };

export default async function NewAccountPage() {
  const [customers, branches] = await Promise.all([
    readCollection("customers"),
    readCollection("branches"),
  ]);

  return (
    <div>
      <PageHeader
        eyebrow="Accounts"
        title="Open a New Account"
        description="Create a new savings, current, fixed deposit or target savings account for an existing customer."
      />
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <AccountForm customers={customers} branches={branches} />
        </div>
      </div>
    </div>
  );
}
