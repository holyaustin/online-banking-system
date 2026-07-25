import Link from "next/link";
import { Users, ArrowUpRight, UserRound } from "lucide-react";

export default function BranchCard({ branch, customerCount }) {
  return (
    <Link
      href={`/branches/${branch.id}`}
      className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lg"
    >
      <div>
        <div className="flex items-start justify-between">
          <span className="rounded-md bg-brand-50 px-2 py-1 text-xs font-semibold tracking-wide text-brand-700">
            {branch.code}
          </span>
          <ArrowUpRight className="h-4 w-4 text-slate-300 transition group-hover:text-brand-600" />
        </div>
        <h3 className="mt-3 font-display text-base font-semibold text-ink-900 group-hover:text-brand-700">
          {branch.name}
        </h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-500">{branch.address}</p>
        <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-400">
          <UserRound className="h-3.5 w-3.5" /> Manager: {branch.manager}
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
        <span className="flex items-center gap-1.5 font-medium text-ink-900">
          <Users className="h-4 w-4 text-brand-600" /> {customerCount} customers
        </span>
        <span className="text-xs text-slate-500">Est. {branch.dateEstablished?.slice(0, 4)}</span>
      </div>
    </Link>
  );
}
