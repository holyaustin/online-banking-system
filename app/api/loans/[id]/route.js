import { NextResponse } from "next/server";
import { findById, updateRecord, deleteRecord } from "@/lib/db";

export async function GET(request, { params }) {
  const { id } = await params;
  const loan = await findById("loans", id);
  if (!loan) {
    return NextResponse.json({ error: "Loan not found" }, { status: 404 });
  }
  return NextResponse.json({ data: loan });
}

// Updates a loan's status. When a loan moves to "Disbursed" for the first
// time, the approved amount is automatically credited into the linked
// account balance — this is the automated part of the loan pipeline.
export async function PUT(request, { params }) {
  const { id } = await params;
  const body = await request.json();

  const loan = await findById("loans", id);
  if (!loan) {
    return NextResponse.json({ error: "Loan not found" }, { status: 404 });
  }

  const nextStatus = body.status || loan.status;
  const wasDisbursed = loan.status === "Disbursed";
  const willBeDisbursed = nextStatus === "Disbursed";

  if (willBeDisbursed && !wasDisbursed && loan.accountId) {
    const account = await findById("accounts", loan.accountId);
    if (account) {
      await updateRecord("accounts", account.id, {
        balance: Number(account.balance) + Number(loan.amountRequested),
      });
    }
  }

  const updated = await updateRecord("loans", id, { status: nextStatus });
  return NextResponse.json({ data: updated });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const ok = await deleteRecord("loans", id);
  if (!ok) {
    return NextResponse.json({ error: "Loan not found" }, { status: 404 });
  }
  return NextResponse.json({ data: { id }, message: "Loan record deleted" });
}
