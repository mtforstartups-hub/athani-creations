import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { ensureDatabaseTables } from "@/lib/db/init";
import { collections } from "@/lib/db/schema";
import { adminCollectionSchema } from "@/lib/validation/admin";

function parseId(raw: string): number | null {
  const num = Number.parseInt(raw, 10);
  return Number.isFinite(num) && num > 0 ? num : null;
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdminApiSession();
  if (response) return response;

  const { id: rawId } = await params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Invalid collection ID." },
      { status: 400 }
    );
  }

  await ensureDatabaseTables();
  const [collection] = await db
    .select()
    .from(collections)
    .where(eq(collections.id, id))
    .limit(1);

  if (!collection) {
    return NextResponse.json(
      { ok: false, error: "Collection not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ ok: true, collection });
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { response } = await requireAdminApiSession();
  if (response) return response;

  const { id: rawId } = await params;
  const id = parseId(rawId);
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "Invalid collection ID." },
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

  const parsed = adminCollectionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid collection data.",
      },
      { status: 400 }
    );
  }

  const now = new Date().toISOString();

  try {
    await ensureDatabaseTables();
    const [existing] = await db
      .select()
      .from(collections)
      .where(eq(collections.id, id))
      .limit(1);

    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Collection not found." },
        { status: 404 }
      );
    }

    await db
      .update(collections)
      .set({
        name: parsed.data.name,
        tagline: parsed.data.tagline,
        description: parsed.data.description,
        heroImage: parsed.data.heroImage,
        sortOrder: parsed.data.sortOrder,
        updatedAt: now,
      })
      .where(eq(collections.id, id));

    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath(`/collections/${existing.slug}`);

    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("Failed to update collection:", err);
    return NextResponse.json(
      { ok: false, error: "Could not update collection." },
      { status: 500 }
    );
  }
}
