import { readCollection } from "@/lib/db";
import PageHeader from "@/components/PageHeader";
import LoanForm from "@/components/LoanForm";

export const metadata = { title: "New Loan Application | Poly Unwana Microfinance Bank" };

export default async function NewLoanPage() {
  const [customers, accounts] = await Promise.all([
    readCollection("customers"),
    readCollection("accounts"),
  ]);

  return (
    <div>
      <PageHeader
        eyebrow="Credit"
        title="New Loan Application"
        description="Submit a loan application on behalf of a customer for review and approval."
      />
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <LoanForm customers={customers} accounts={accounts} />
        </div>
      </div>
    </div>
  );
}
