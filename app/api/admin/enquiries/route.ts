import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/auth/admin";
import { getAllEnquiries } from "@/lib/db/queries";

export async function GET() {
  const { response } = await requireAdminApiSession();
  if (response) return response;

  const list = await getAllEnquiries();
  return NextResponse.json({ ok: true, enquiries: list });
}
