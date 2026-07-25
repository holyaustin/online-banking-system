"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";

const GENDERS = ["Male", "Female"];
const STATUSES = ["Active", "Dormant", "Suspended"];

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

export default function CustomerForm({ customer, branches }) {
  const router = useRouter();
  const isEdit = Boolean(customer);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    firstName: customer?.firstName || "",
    lastName: customer?.lastName || "",
    gender: customer?.gender || "Male",
    email: customer?.email || "",
    phone: customer?.phone || "",
    customerNo: customer?.customerNo || "",
    address: customer?.address || "",
    occupation: customer?.occupation || "",
    dateOfBirth: customer?.dateOfBirth || "",
    dateRegistered: customer?.dateRegistered || "",
    branchId: customer?.branchId || branches[0]?.id || "",
    status: customer?.status || "Active",
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const url = isEdit ? `/api/customers/${customer.id}` : "/api/customers";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Something went wrong");

      router.push(`/customers/${json.data.id}`);
      router.refresh();
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <section>
        <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-600">
          Personal Information
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Field label="First Name" required>
            <input required className={inputClass} value={form.firstName} onChange={(e) => update("firstName", e.target.value)} />
          </Field>
          <Field label="Last Name" required>
            <input required className={inputClass} value={form.lastName} onChange={(e) => update("lastName", e.target.value)} />
          </Field>
          <Field label="Gender">
            <select className={inputClass} value={form.gender} onChange={(e) => update("gender", e.target.value)}>
              {GENDERS.map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
          </Field>
          <Field label="Customer Number">
            <input className={inputClass} placeholder="PUMB-100000" value={form.customerNo} onChange={(e) => update("customerNo", e.target.value)} />
          </Field>
          <Field label="Email Address" required>
            <input type="email" required className={inputClass} value={form.email} onChange={(e) => update("email", e.target.value)} />
          </Field>
          <Field label="Phone Number" required>
            <input required className={inputClass} value={form.phone} onChange={(e) => update("phone", e.target.value)} />
          </Field>
          <Field label="Date of Birth">
            <input type="date" className={inputClass} value={form.dateOfBirth} onChange={(e) => update("dateOfBirth", e.target.value)} />
          </Field>
          <Field label="Occupation">
            <input className={inputClass} value={form.occupation} onChange={(e) => update("occupation", e.target.value)} />
          </Field>
          <Field label="Address">
            <input className={inputClass} value={form.address} onChange={(e) => update("address", e.target.value)} />
          </Field>
        </div>
      </section>

      <section>
        <h2 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-600">
          Bank Details
        </h2>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          <Field label="Branch" required>
            <select required className={inputClass} value={form.branchId} onChange={(e) => update("branchId", e.target.value)}>
              {branches.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
            </select>
          </Field>
          <Field label="Status">
            <select className={inputClass} value={form.status} onChange={(e) => update("status", e.target.value)}>
              {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </Field>
        </div>
      </section>

      <div className="flex items-center gap-3 border-t border-slate-200 pt-6">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          {isEdit ? "Save Changes" : "Register Customer"}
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
