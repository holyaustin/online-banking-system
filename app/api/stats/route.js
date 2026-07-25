import { NextResponse } from "next/server";
import { readCollection } from "@/lib/db";

export async function GET() {
  const [customers, accounts, branches, transactions, loans] = await Promise.all([
    readCollection("customers"),
    readCollection("accounts"),
    readCollection("branches"),
    readCollection("transactions"),
    readCollection("loans"),
  ]);

  const totalDeposits = accounts.reduce((sum, a) => sum + a.balance, 0);
  const activeLoans = loans.filter((l) => l.status === "Disbursed").length;
  const pendingLoans = loans.filter((l) => l.status === "Pending").length;
  const activeCustomers = customers.filter((c) => c.status === "Active").length;

  return NextResponse.json({
    data: {
      totalCustomers: customers.length,
      totalAccounts: accounts.length,
      totalBranches: branches.length,
      totalDeposits,
      activeLoans,
      pendingLoans,
      activeCustomers,
      transactionCount: transactions.length,
    },
  });
}
