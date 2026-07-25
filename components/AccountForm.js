"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";

const ACCOUNT_TYPES = ["Savings", "Current", "Fixed Deposit", "Target Savings"];
const STATUSES = ["Active", "Dormant", "Suspended", "Closed"];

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

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-ink-900 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500/20";

export default function AccountForm({ account, customers, branches }) {
  const router = useRouter();
  const isEdit = Boolean(account);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    accountNumber: account?.accountNumber || "",
    customerId: account?.customerId || customers[0]?.id || "",
    branchId: account?.branchId || branches[0]?.id || "",
    accountType: account?.accountType || ACCOUNT_TYPES[0],
    balance: account?.balance ?? 0,
    interestRate: account?.interestRate ?? 2.5,
    dateOpened: account?.dateOpened || "",
    status: account?.status || "Active",
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const url = isEdit ? `/api/accounts/${account.id}` : "/api/accounts";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");

      router.push(`/accounts/${json.data.id}`);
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
          <select required className={inputClass} value={form.customerId} onChange={(e) => update("customerId", e.target.value)}>
            {customers.map((c) => (
              <option key={c.id} value={c.id}>{c.firstName} {c.lastName} ({c.customerNo})</option>
            ))}
          </select>
        </Field>
        <Field label="Branch" required>
          <select required className={inputClass} value={form.branchId} onChange={(e) => update("branchId", e.target.value)}>
            {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </Field>
        <Field label="Account Type" required>
          <select required className={inputClass} value={form.accountType} onChange={(e) => update("accountType", e.target.value)}>
            {ACCOUNT_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field label="Account Number">
          <input className={inputClass} placeholder="Auto-generated if left blank" value={form.accountNumber} onChange={(e) => update("accountNumber", e.target.value)} />
        </Field>
        <Field label="Opening Balance (NGN)" required>
          <input type="number" min="0" required className={inputClass} value={form.balance} onChange={(e) => update("balance", e.target.value)} />
        </Field>
        <Field label="Interest Rate (% p.a.)">
          <input type="number" min="0" step="0.1" className={inputClass} value={form.interestRate} onChange={(e) => update("interestRate", e.target.value)} />
        </Field>
        <Field label="Date Opened">
          <input type="date" className={inputClass} value={form.dateOpened} onChange={(e) => update("dateOpened", e.target.value)} />
        </Field>
        <Field label="Status">
          <select className={inputClass} value={form.status} onChange={(e) => update("status", e.target.value)}>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </Field>
      </div>

      <div className="flex items-center gap-3 border-t border-slate-200 pt-6">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {isEdit ? "Save Changes" : "Open Account"}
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
