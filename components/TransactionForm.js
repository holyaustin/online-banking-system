"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Send } from "lucide-react";
import { formatCurrency, fullName } from "@/lib/helpers";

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

const CHANNELS = ["Cashier", "ATM", "Online", "Mobile"];

export default function TransactionForm({ accounts }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [accountId, setAccountId] = useState(accounts[0]?.id || "");

  const selectedAccount = useMemo(() => accounts.find((a) => a.id === accountId), [accountId, accounts]);

  const [form, setForm] = useState({
    type: "Deposit",
    amount: 1000,
    date: new Date().toISOString().slice(0, 10),
    narration: "",
    channel: "Cashier",
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await fetch("/api/transactions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, accountId }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");

      router.push("/transactions");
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
        <Field label="Account" required>
          <select required className={inputClass} value={accountId} onChange={(e) => setAccountId(e.target.value)}>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.accountNumber} — {a.customer ? fullName(a.customer) : "Unknown"}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Transaction Type" required>
          <select required className={inputClass} value={form.type} onChange={(e) => update("type", e.target.value)}>
            <option value="Deposit">Deposit</option>
            <option value="Withdrawal">Withdrawal</option>
          </select>
        </Field>
        <Field label="Amount (NGN)" required>
          <input type="number" min="1" required className={inputClass} value={form.amount} onChange={(e) => update("amount", e.target.value)} />
        </Field>
        <Field label="Channel">
          <select className={inputClass} value={form.channel} onChange={(e) => update("channel", e.target.value)}>
            {CHANNELS.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Date">
          <input type="date" className={inputClass} value={form.date} onChange={(e) => update("date", e.target.value)} />
        </Field>
      </div>

      <Field label="Narration">
        <input
          className={inputClass}
          placeholder="e.g. Cash deposit at counter"
          value={form.narration}
          onChange={(e) => update("narration", e.target.value)}
        />
      </Field>

      {selectedAccount && (
        <p className="text-xs font-medium text-slate-500">
          Current balance for {selectedAccount.accountNumber}: {formatCurrency(selectedAccount.balance)}
        </p>
      )}

      <div className="flex items-center gap-3 border-t border-slate-200 pt-6">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          Post Transaction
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
