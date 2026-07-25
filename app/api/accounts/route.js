import { NextResponse } from "next/server";
import { readCollection, insertRecord, findById } from "@/lib/db";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "";
  const status = searchParams.get("status") || "";
  const customerId = searchParams.get("customer") || "";

  let accounts = await readCollection("accounts");
  if (type) accounts = accounts.filter((a) => a.accountType === type);
  if (status) accounts = accounts.filter((a) => a.status === status);
  if (customerId) accounts = accounts.filter((a) => a.customerId === customerId);

  return NextResponse.json({ data: accounts, total: accounts.length });
}

export async function POST(request) {
  const body = await request.json();

  const required = ["customerId", "branchId", "accountType"];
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
    accountNumber: body.accountNumber || `20311${Date.now().toString().slice(-5)}`,
    customerId: body.customerId,
    branchId: body.branchId,
    accountType: body.accountType,
    balance: Number(body.balance) || 0,
    dateOpened: body.dateOpened || new Date().toISOString().slice(0, 10),
    status: body.status || "Active",
    interestRate: Number(body.interestRate) || 0,
  };

  const created = await insertRecord("accounts", record, "acc");
  return NextResponse.json({ data: created }, { status: 201 });
}
