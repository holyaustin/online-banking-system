import Link from "next/link";
import { Landmark, MapPin, Mail, Phone } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-black/5 bg-ink-900 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white">
              <Landmark className="h-[18px] w-[18px]" strokeWidth={2.2} />
            </span>
            <span className="font-display text-sm font-semibold text-white">
              Online Banking System
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            A centralised digital banking platform for Poly Unwana
            Microfinance Bank, Afikpo — managing customer accounts,
            deposits, withdrawals and loans across all branches.
          </p>
        </div>

        <div>
          <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-brand-300">
            Navigate
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/" className="hover:text-white">Dashboard</Link></li>
            <li><Link href="/customers" className="hover:text-white">Customers</Link></li>
            <li><Link href="/accounts" className="hover:text-white">Accounts</Link></li>
            <li><Link href="/transactions" className="hover:text-white">Transactions</Link></li>
            <li><Link href="/loans" className="hover:text-white">Loans</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xs font-semibold uppercase tracking-widest text-brand-300">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
              1 Bank Road, Afikpo, Ebonyi State, Nigeria
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-brand-400" />
              info@polyunwanambank.ng
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-brand-400" />
              +234 804 000 0000
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="mx-auto max-w-7xl px-4 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          &copy; {year} Poly Unwana Microfinance Bank, Afikpo. Online Banking
          System — a final year project built with Next.js.
        </p>
      </div>
    </footer>
  );
}
