import { NextResponse } from "next/server";
import { readCollection, insertRecord } from "@/lib/db";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim().toLowerCase() || "";
  const branch = searchParams.get("branch") || "";
  const status = searchParams.get("status") || "";

  let customers = await readCollection("customers");

  if (q) {
    customers = customers.filter((c) => {
      const haystack = `${c.firstName} ${c.lastName} ${c.customerNo} ${c.email} ${c.phone}`.toLowerCase();
      return haystack.includes(q);
    });
  }
  if (branch) customers = customers.filter((c) => c.branchId === branch);
  if (status) customers = customers.filter((c) => c.status === status);

  return NextResponse.json({ data: customers, total: customers.length });
}

export async function POST(request) {
  const body = await request.json();

  const required = ["firstName", "lastName", "email", "phone", "branchId"];
  const missing = required.filter((field) => !body[field]);
  if (missing.length) {
    return NextResponse.json(
      { error: `Missing required fields: ${missing.join(", ")}` },
      { status: 400 }
    );
  }

  const record = {
    customerNo: body.customerNo || `PUMB-${Date.now().toString().slice(-6)}`,
    firstName: body.firstName,
    lastName: body.lastName,
    gender: body.gender || "Male",
    email: body.email,
    phone: body.phone,
    address: body.address || "",
    occupation: body.occupation || "",
    dateOfBirth: body.dateOfBirth || "",
    dateRegistered: body.dateRegistered || new Date().toISOString().slice(0, 10),
    branchId: body.branchId,
    status: body.status || "Active",
  };

  const created = await insertRecord("customers", record, "cus");
  return NextResponse.json({ data: created }, { status: 201 });
}
