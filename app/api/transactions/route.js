import { NextResponse } from "next/server";
import { readCollection, insertRecord, findById, updateRecord } from "@/lib/db";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const accountId = searchParams.get("account") || "";
  const type = searchParams.get("type") || "";

  let records = await readCollection("transactions");
  if (accountId) records = records.filter((r) => r.accountId === accountId);
  if (type) records = records.filter((r) => r.type === type);

  records = [...records].sort((a, b) => new Date(b.date) - new Date(a.date));

  return NextResponse.json({ data: records, total: records.length });
}

// Posting a transaction automatically updates the account balance —
// Deposits increase it, Withdrawals decrease it (rejected if funds are
// insufficient or the account is not Active).
export async function POST(request) {
  const body = await request.json();

  const required = ["accountId", "type", "amount"];
  const missing = required.filter((field) => !body[field]);
  if (missing.length) {
    return NextResponse.json(
      { error: `Missing required fields: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  const account = await findById("accounts", body.accountId);
  if (!account) {
    return NextResponse.json({ error: "Selected account does not exist" }, { status: 400 });
  }
  if (account.status !== "Active") {
    return NextResponse.json(
      { error: `This account is ${account.status.toLowerCase()} and cannot transact.` },
      { status: 400 }
    );
  }

  const amount = Number(body.amount);
  if (amount <= 0) {
    return NextResponse.json({ error: "Amount must be greater than zero" }, { status: 400 });
  }

  if (body.type === "Withdrawal" && amount > account.balance) {
    return NextResponse.json(
      { error: `Insufficient balance. Available balance is ₦${account.balance.toLocaleString()}.` },
      { status: 400 }
    );
  }

  const newBalance =
    body.type === "Deposit" ? account.balance + amount : account.balance - amount;

  const record = {
    accountId: body.accountId,
    type: body.type,
    amount,
    balanceAfter: newBalance,
    date: body.date || new Date().toISOString().slice(0, 10),
    narration: body.narration || "",
    channel: body.channel || "Cashier",
    reference: body.reference || `TRX-${Date.now().toString().slice(-8)}`,
  };

  const created = await insertRecord("transactions", record, "txn");
  await updateRecord("accounts", account.id, { balance: newBalance });

  return NextResponse.json({ data: created }, { status: 201 });
}
