import { NextResponse } from "next/server";
import { readCollection, insertRecord, findById } from "@/lib/db";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") || "";
  const customerId = searchParams.get("customer") || "";

  let loans = await readCollection("loans");
  if (status) loans = loans.filter((l) => l.status === status);
  if (customerId) loans = loans.filter((l) => l.customerId === customerId);

  loans = [...loans].sort((a, b) => new Date(b.dateApplied) - new Date(a.dateApplied));

  return NextResponse.json({ data: loans, total: loans.length });
}

export async function POST(request) {
  const body = await request.json();

  const required = ["customerId", "accountId", "loanType", "amountRequested"];
  const missing = required.filter((field) => !body[field]);
  if (missing.length) {
    return NextResponse.json(
      { error: `Missing required fields: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  const customer = await findById("customers", body.customerId);
  if (!customer) {
    return NextResponse.json({ error: "Selected customer does not exist" }, { status: 400 });
  }

  const record = {
    customerId: body.customerId,
    accountId: body.accountId,
    loanType: body.loanType,
    amountRequested: Number(body.amountRequested),
    interestRate: Number(body.interestRate) || 15,
    tenureMonths: Number(body.tenureMonths) || 12,
    status: "Pending",
    dateApplied: body.dateApplied || new Date().toISOString().slice(0, 10),
    purpose: body.purpose || "",
    guarantorName: body.guarantorName || "",
  };

  const created = await insertRecord("loans", record, "lon");
  return NextResponse.json({ data: created }, { status: 201 });
}
