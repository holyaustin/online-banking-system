"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Send } from "lucide-react";
import { fullName } from "@/lib/helpers";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-ink-900 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20";

function Field({ label, children, required }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink-900">
        {label} {required && <span className="text-brand-600">*</span>}
      </span>
      {children}
    </label>
  );
}

const LOAN_TYPES = ["Personal", "Business", "Agricultural", "Asset Finance"];

export default function LoanForm({ customers, accounts }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [customerId, setCustomerId] = useState(customers[0]?.id || "");

  const customerAccounts = useMemo(
    () => accounts.filter((a) => a.customerId === customerId),
    [customerId, accounts]
  );

  const [form, setForm] = useState({
    accountId: "",
    loanType: LOAN_TYPES[0],
    amountRequested: 100000,
    interestRate: 15,
    tenureMonths: 12,
    dateApplied: new Date().toISOString().slice(0, 10),
    purpose: "",
    guarantorName: "",
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleCustomerChange(id) {
    setCustomerId(id);
    const firstAccount = accounts.find((a) => a.customerId === id);
    update("accountId", firstAccount?.id || "");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await fetch("/api/loans", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, customerId }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");

      router.push(`/loans/${json.data.id}`);
      router.refresh();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Customer" required>
          <select required className={inputClass} value={customerId} onChange={(e) => handleCustomerChange(e.target.value)}>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>{fullName(c)} ({c.customerNo})</option>
            ))}
          </select>
        </Field>
        <Field label="Disbursement Account" required>
          <select required className={inputClass} value={form.accountId} onChange={(e) => update("accountId", e.target.value)}>
            <option value="">Select account</option>
            {customerAccounts.map((a) => (
              <option key={a.id} value={a.id}>{a.accountNumber} — {a.accountType}</option>
            ))}
          </select>
        </Field>
        <Field label="Loan Type" required>
          <select required className={inputClass} value={form.loanType} onChange={(e) => update("loanType", e.target.value)}>
            {LOAN_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Amount Requested (NGN)" required>
          <input type="number" min="1000" required className={inputClass} value={form.amountRequested} onChange={(e) => update("amountRequested", e.target.value)} />
        </Field>
        <Field label="Interest Rate (% p.a.)">
          <input type="number" min="0" step="0.5" className={inputClass} value={form.interestRate} onChange={(e) => update("interestRate", e.target.value)} />
        </Field>
        <Field label="Tenure (Months)">
          <input type="number" min="1" className={inputClass} value={form.tenureMonths} onChange={(e) => update("tenureMonths", e.target.value)} />
        </Field>
        <Field label="Date Applied">
          <input type="date" className={inputClass} value={form.dateApplied} onChange={(e) => update("dateApplied", e.target.value)} />
        </Field>
        <Field label="Guarantor Name">
          <input className={inputClass} value={form.guarantorName} onChange={(e) => update("guarantorName", e.target.value)} />
        </Field>
      </div>

      <Field label="Purpose of Loan">
        <textarea
          rows={3}
          className={inputClass}
          placeholder="e.g. Expansion of provisions store"
          value={form.purpose}
          onChange={(e) => update("purpose", e.target.value)}
        />
      </Field>

      <div className="flex items-center gap-3 border-t border-slate-200 pt-6">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Submit Loan Application
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
