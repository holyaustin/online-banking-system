import Link from "next/link";
import { Mail, Phone, Briefcase } from "lucide-react";
import Avatar from "./Avatar";
import Badge from "./Badge";
import { fullName, customerStatusStyles } from "@/lib/helpers";

export default function CustomerCard({ customer }) {
  return (
    <Link
      href={`/customers/${customer.id}`}
      className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar customer={customer} />
          <div>
            <p className="font-display text-base font-semibold text-ink-900 group-hover:text-brand-700">
              {fullName(customer)}
            </p>
            <p className="text-sm text-slate-500">{customer.occupation || "—"}</p>
          </div>
        </div>
        <Badge className={customerStatusStyles(customer.status)}>{customer.status}</Badge>
      </div>

      <div className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-sm text-slate-500">
        <p className="font-medium text-brand-700">
          {customer.branch?.name || "—"}
          <span className="ml-1 text-slate-400">({customer.branch?.code || "N/A"})</span>
        </p>
        <p className="flex items-center gap-2 truncate">
          <Mail className="h-3.5 w-3.5 shrink-0" /> {customer.email}
        </p>
        <p className="flex items-center gap-2">
          <Phone className="h-3.5 w-3.5 shrink-0" /> {customer.phone}
        </p>
        <p className="flex items-center gap-2">
          <Briefcase className="h-3.5 w-3.5 shrink-0" /> {customer.occupation || "—"}
        </p>
      </div>

      <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-400">
        {customer.customerNo}
      </p>
    </Link>
  );
}
