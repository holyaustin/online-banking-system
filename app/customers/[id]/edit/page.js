import { notFound } from "next/navigation";
import { readCollection, findById } from "@/lib/db";
import { fullName } from "@/lib/helpers";
import PageHeader from "@/components/PageHeader";
import CustomerForm from "@/components/CustomerForm";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const customer = await findById("customers", id);
  return { title: customer ? `Edit ${fullName(customer)} | Poly Unwana Microfinance Bank` : "Customer Not Found" };
}

export default async function EditCustomerPage({ params }) {
  const { id } = await params;
  const customer = await findById("customers", id);
  if (!customer) notFound();

  const branches = await readCollection("branches");

  return (
    <div>
      <PageHeader
        eyebrow="Customer Relationship"
        title={`Edit ${fullName(customer)}`}
        description="Update this customer's personal or bank details."
      />
      <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
          <CustomerForm customer={customer} branches={branches} />
        </div>
      </div>
    </div>
  );
}
