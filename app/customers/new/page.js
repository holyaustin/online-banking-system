import { readCollection } from "@/lib/db";
import PageHeader from "@/components/PageHeader";
import CustomerForm from "@/components/CustomerForm";

export const metadata = { title: "Register Customer | Poly Unwana Microfinance Bank" };

export default async function NewCustomerPage() {
  const branches = await readCollection("branches");

  return (
    <div>
      <PageHeader
        eyebrow="Customer Relationship"
        title="Register New Customer"
        description="Onboard a new customer. All records are saved to the JSON data store."
      />
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <CustomerForm branches={branches} />
        </div>
      </div>
    </div>
  );
}
