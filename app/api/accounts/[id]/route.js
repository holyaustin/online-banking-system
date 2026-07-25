import { NextResponse } from "next/server";
import { findById, updateRecord, deleteRecord } from "@/lib/db";

export async function GET(request, { params }) {
  const { id } = await params;
  const account = await findById("accounts", id);
  if (!account) {
    return NextResponse.json({ error: "Account not found" }, { status: 404 });
  }
  return NextResponse.json({ data: account });
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  const updates = { ...body };
  if (updates.balance !== undefined) updates.balance = Number(updates.balance);
  if (updates.interestRate !== undefined) updates.interestRate = Number(updates.interestRate);

  const updated = await updateRecord("accounts", id, updates);
  if (!updated) {
    return NextResponse.json({ error: "Account not found" }, { status: 404 });
  }
  return NextResponse.json({ data: updated });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const ok = await deleteRecord("accounts", id);
  if (!ok) {
    return NextResponse.json({ error: "Account not found" }, { status: 404 });
  }
  return NextResponse.json({ data: { id }, message: "Account deleted" });
}
