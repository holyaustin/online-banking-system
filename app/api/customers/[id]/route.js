import { NextResponse } from "next/server";
import { findById, updateRecord, deleteRecord } from "@/lib/db";

export async function GET(request, { params }) {
  const { id } = await params;
  const customer = await findById("customers", id);
  if (!customer) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }
  return NextResponse.json({ data: customer });
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const body = await request.json();
  const updated = await updateRecord("customers", id, body);
  if (!updated) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }
  return NextResponse.json({ data: updated });
}

export async function DELETE(request, { params }) {
  const { id } = await params;
  const ok = await deleteRecord("customers", id);
  if (!ok) {
    return NextResponse.json({ error: "Customer not found" }, { status: 404 });
  }
  return NextResponse.json({ data: { id }, message: "Customer deleted" });
}
