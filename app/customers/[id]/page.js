import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone, MapPin, Briefcase, Building2, Pencil, PlusCircle } from "lucide-react";
import { readCollection, findById } from "@/lib/db";
import {
  enrichCustomer,
  enrichAccountList,
  enrichLoanList,
  fullName,
  formatDate,
  customerStatusStyles,
} from "@/lib/helpers";
import Avatar from "@/components/Avatar";
import Badge from "@/components/Badge";
import DeleteButton from "@/components/DeleteButton";
import AccountTable from "@/components/AccountTable";
import LoanTable from "@/components/LoanTable";
import EmptyState from "@/components/EmptyState";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const customer = await findById("customers", id);
  return { title: customer ? `${fullName(customer)} | Customers` : "Customer Not Found" };
}

export default async function CustomerDetailPage({ params }) {
  const { id } = await params;
  const customer = await findById("customers", id);
  if (!customer) notFound();

  const [branches, accounts, customers, loans] = await Promise.all([
    readCollection("branches"),
    readCollection("accounts"),
    readCollection("customers"),
    readCollection("loans"),
  ]);

  const enriched = enrichCustomer(customer, { branches });
  const custAccounts = enrichAccountList(
    accounts.filter((a) => a.customerId === customer.id),
    { customers, branches }
  );
  const custLoans = enrichLoanList(
    loans.filter((l) => l.customerId === customer.id),
    { customers, accounts }
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Link href="/customers" className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-700">
        <ArrowLeft className="h-4 w-4" /> Back to Customers
      </Link>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar customer={enriched} size="lg" />
            <div>
              <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-900">
                {fullName(enriched)}
              </h1>
              <p className="mt-1 text-sm font-medium text-brand-700">
                {enriched.branch?.name || "—"}
              </p>
              <p className="text-sm text-slate-500">{enriched.occupation || "—"}</p>
            </div>
          </div>
          <div className="flex flex-col items-start gap-3 sm:items-end">
            <Badge className={customerStatusStyles(enriched.status)}>{enriched.status}</Badge>
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400">
              {enriched.customerNo}
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 border-t border-slate-100 pt-8 sm:grid-cols-2">
          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Contact Information
            </h2>
            <p className="flex items-center gap-2.5 text-sm text-ink-900">
              <Mail className="h-4 w-4 text-brand-600" /> {enriched.email}
            </p>
            <p className="flex items-center gap-2.5 text-sm text-ink-900">
              <Phone className="h-4 w-4 text-brand-600" /> {enriched.phone}
            </p>
            <p className="flex items-center gap-2.5 text-sm text-ink-900">
              <MapPin className="h-4 w-4 text-brand-600" /> {enriched.address || "—"}
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Bank Details
            </h2>
            <p className="flex items-center gap-2.5 text-sm text-ink-900">
              <Building2 className="h-4 w-4 text-brand-600" /> {enriched.branch?.name || "—"}
            </p>
            <p className="flex items-center gap-2.5 text-sm text-ink-900">
              <Briefcase className="h-4 w-4 text-brand-600" /> {enriched.occupation || "—"}
            </p>
            <p className="text-sm text-ink-900">
              Registered: <span className="font-medium">{formatDate(enriched.dateRegistered)}</span>
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
          <Link
            href={`/customers/${enriched.id}/edit`}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700"
          >
            <Pencil className="h-4 w-4" /> Edit Customer
          </Link>
          <DeleteButton
            endpoint={`/api/customers/${enriched.id}`}
            redirectTo="/customers"
            label={fullName(enriched)}
            buttonText="Delete Customer"
          />
        </div>
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-600">
            Accounts ({custAccounts.length})
          </h2>
          <Link href="/accounts/new" className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-600 hover:underline">
            <PlusCircle className="h-3.5 w-3.5" /> Open new account
          </Link>
        </div>
        <div className="mt-4">
          {custAccounts.length === 0 ? (
            <EmptyState title="No accounts yet" description="This customer has no accounts opened." />
          ) : (
            <AccountTable accounts={custAccounts} showCustomer={false} />
          )}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-brand-600">
          Loan History ({custLoans.length})
        </h2>
        {custLoans.length === 0 ? (
          <EmptyState title="No loan applications" description="This customer has not applied for a loan." />
        ) : (
          <LoanTable loans={custLoans} />
        )}
      </div>
    </div>
  );
}
