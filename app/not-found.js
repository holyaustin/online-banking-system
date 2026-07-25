import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
        <SearchX className="h-7 w-7" />
      </span>
      <h1 className="mt-6 font-display text-2xl font-semibold text-ink-900">
        Record not found
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        The page, customer, account or loan you're looking for doesn't exist
        or may have been removed from the system.
      </p>
      <Link
        href="/customers"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card hover:bg-brand-700"
      >
        Back to Customers
      </Link>
    </div>
  );
}
