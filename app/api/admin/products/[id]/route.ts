import { and, eq, ne } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { ensureDatabaseTables } from "@/lib/db/init";
import { getProductById } from "@/lib/db/queries";
import { collections, products, productVariants } from "@/lib/db/schema";
import { adminProductSchema } from "@/lib/validation/admin";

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
    return NextResponse.json({ ok: false, error: "Invalid product ID." }, { status: 400 });
  }

  const product = await getProductById(id);
  if (!product) {
    return NextResponse.json({ ok: false, error: "Product not found." }, { status: 404 });
  }

  return NextResponse.json({ ok: true, product });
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
    return NextResponse.json({ ok: false, error: "Invalid product ID." }, { status: 400 });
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

  const parsed = adminProductSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid product details.",
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const now = new Date().toISOString();

  try {
    await ensureDatabaseTables();

    const existing = await getProductById(id);
    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Product not found." },
        { status: 404 }
      );
    }

    const [col] = await db
      .select({ id: collections.id, slug: collections.slug })
      .from(collections)
      .where(eq(collections.id, data.collectionId))
      .limit(1);

    if (!col) {
      return NextResponse.json(
        { ok: false, error: "Selected collection does not exist." },
        { status: 400 }
      );
    }

    const [slugConflict] = await db
      .select({ id: products.id })
      .from(products)
      .where(and(eq(products.slug, data.slug), ne(products.id, id)))
      .limit(1);

    if (slugConflict) {
      return NextResponse.json(
        { ok: false, error: "Another product already uses this slug." },
        { status: 409 }
      );
    }

    await db
      .update(products)
      .set({
        slug: data.slug,
        collectionId: data.collectionId,
        cataloguePage: data.cataloguePage ?? null,
        name: data.name,
        subtitle: data.subtitle,
        description: data.description,
        specificationsJson: JSON.stringify(data.specifications),
        optionsNote: data.optionsNote?.trim() || null,
        moqNote: data.moqNote?.trim() || null,
        footnote: data.footnote?.trim() || null,
        priceOnEnquiry: data.priceOnEnquiry,
        region: data.region,
        scentFamily: data.scentFamily,
        scentNotesJson: JSON.stringify(data.scentNotes),
        occasionsJson: JSON.stringify(data.occasions),
        idealSpace: data.idealSpace,
        intensity: data.intensity,
        bannerImage: data.bannerImage,
        cardImage: data.cardImage,
        altImage: data.altImage,
        isFeatured: data.isFeatured,
        isActive: data.isActive,
        sortOrder: data.sortOrder,
        updatedAt: now,
      })
      .where(eq(products.id, id));

    await db.delete(productVariants).where(eq(productVariants.productId, id));

    for (let i = 0; i < data.variants.length; i += 1) {
      const v = data.variants[i];
      await db.insert(productVariants).values({
        productId: id,
        label: v.label,
        sku: v.sku?.trim() || null,
        retailPrice: v.retailPrice ?? null,
        bulk20Price: v.bulk20Price ?? null,
        bulk50Price: v.bulk50Price ?? null,
        burnOrProdTime: v.burnOrProdTime?.trim() || null,
        sortOrder: i + 1,
      });
    }

    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath("/bespoke-gifting");
    revalidatePath("/our-story");
    if (existing.collectionSlug) {
      revalidatePath(`/collections/${existing.collectionSlug}`);
    }
    revalidatePath(`/collections/${col.slug}`);
    revalidatePath(`/products/${existing.slug}`);
    revalidatePath(`/products/${data.slug}`);

    return NextResponse.json({ ok: true, id, slug: data.slug });
  } catch (err) {
    console.error("Failed to update product:", err);
    return NextResponse.json(
      { ok: false, error: "Could not update product." },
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
    return NextResponse.json({ ok: false, error: "Invalid product ID." }, { status: 400 });
  }

  try {
    await ensureDatabaseTables();
    const existing = await getProductById(id);
    if (!existing) {
      return NextResponse.json(
        { ok: false, error: "Product not found." },
        { status: 404 }
      );
    }

    await db.delete(products).where(eq(products.id, id));

    revalidatePath("/");
    revalidatePath("/shop");
    revalidatePath("/bespoke-gifting");
    revalidatePath("/our-story");
    if (existing.collectionSlug) {
      revalidatePath(`/collections/${existing.collectionSlug}`);
    }
    revalidatePath(`/products/${existing.slug}`);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to delete product:", err);
    return NextResponse.json(
      { ok: false, error: "Could not delete product." },
      { status: 500 }
    );
  }
}
