import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { ensureDatabaseTables } from "@/lib/db/init";
import { enquiries } from "@/lib/db/schema";
import { adminEnquiryUpdateSchema } from "@/lib/validation/admin";

function parseId(raw: string): number | null {
  const num = Number.parseInt(raw, 10);
  return Number.isFinite(num) && num > 0 ? num : null;
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdminApiSession();
  if (response) return response;

  const { id: rawId } = await params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Invalid enquiry ID." },
      { status: 400 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = adminEnquiryUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid update payload." },
      { status: 400 }
    );
  }

  try {
    await ensureDatabaseTables();
    const [existing] = await db
      .select({ id: enquiries.id })
      .from(enquiries)
      .where(eq(enquiries.id, id))
      .limit(1);

    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Enquiry not found." },
        { status: 404 }
      );
    }

    const updates: Partial<typeof enquiries.$inferInsert> = {
      updatedAt: new Date().toISOString(),
    };
    if (parsed.data.status !== undefined) {
      updates.status = parsed.data.status;
    }
    if (parsed.data.internalNotes !== undefined) {
      updates.internalNotes = parsed.data.internalNotes?.trim() || null;
    }

    await db.update(enquiries).set(updates).where(eq(enquiries.id, id));

    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("Failed to update enquiry:", err);
    return NextResponse.json(
      { ok: false, error: "Could not update enquiry." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdminApiSession();
  if (response) return response;

  const { id: rawId } = await params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Invalid enquiry ID." },
      { status: 400 }
    );
  }

  try {
    await ensureDatabaseTables();
    await db.delete(enquiries).where(eq(enquiries.id, id));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to delete enquiry:", err);
    return NextResponse.json(
      { ok: false, error: "Could not delete enquiry." },
      { status: 500 }
    );
  }
}
