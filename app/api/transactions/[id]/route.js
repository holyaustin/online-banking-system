import { NextResponse } from "next/server";
import { findById, deleteRecord, updateRecord } from "@/lib/db";

export async function GET(request, { params }) {
  const { id } = await params;
  const record = await findById("transactions", id);
  if (!record) {
    return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
  }
  return NextResponse.json({ data: record });
}

// Deleting a transaction (e.g. posted in error) reverses its effect on the
// account balance.
export async function DELETE(request, { params }) {
  const { id } = await params;
  const record = await findById("transactions", id);
  if (!record) {
    return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
  }

  const account = await findById("accounts", record.accountId);
  if (account) {
    const reversedBalance =
      record.type === "Deposit" ? account.balance - record.amount : account.balance + record.amount;
    await updateRecord("accounts", account.id, { balance: reversedBalance });
  }

  await deleteRecord("transactions", id);
  return NextResponse.json({ data: { id }, message: "Transaction reversed and deleted" });
}
