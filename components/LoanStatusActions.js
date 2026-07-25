"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Banknote, XCircle, BadgeCheck, Loader2 } from "lucide-react";

const TRANSITIONS = {
  Pending: [
    { status: "Approved", label: "Approve Loan", icon: CheckCircle2, style: "bg-brand-600 hover:bg-brand-700 text-white" },
    { status: "Rejected", label: "Reject Loan", icon: XCircle, style: "border border-red-200 text-red-600 hover:bg-red-50" },
  ],
  Approved: [
    { status: "Disbursed", label: "Disburse Funds", icon: Banknote, style: "bg-emerald-600 hover:bg-emerald-700 text-white" },
    { status: "Rejected", label: "Reject Loan", icon: XCircle, style: "border border-red-200 text-red-600 hover:bg-red-50" },
  ],
  Disbursed: [
    { status: "Repaid", label: "Mark as Repaid", icon: BadgeCheck, style: "bg-slate-700 hover:bg-slate-800 text-white" },
  ],
  Repaid: [],
  Rejected: [],
};

export default function LoanStatusActions({ loanId, currentStatus }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const actions = TRANSITIONS[currentStatus] || [];
  if (actions.length === 0) return null;

  async function handleTransition(status) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`/api/loans/${loanId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to update loan");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {actions.map((action) => (
        <button
          key={action.status}
          onClick={() => handleTransition(action.status)}
          disabled={loading}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold shadow-card transition disabled:cursor-not-allowed disabled:opacity-60 ${action.style}`}
        >
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <action.icon className="h-4 w-4" />}
          {action.label}
        </button>
      ))}
      {error && <span className="text-sm text-red-600">{error}</span>}
    </div>
  );
}
