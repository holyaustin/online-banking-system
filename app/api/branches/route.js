import { NextResponse } from "next/server";
import { readCollection } from "@/lib/db";

export async function GET() {
  const branches = await readCollection("branches");
  return NextResponse.json({ data: branches, total: branches.length });
}
