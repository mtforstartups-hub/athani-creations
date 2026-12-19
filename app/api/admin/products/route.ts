import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { requireAdminApiSession } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { ensureDatabaseTables } from "@/lib/db/init";
import { getAllProductsWithVariants } from "@/lib/db/queries";
import { collections, products, productVariants } from "@/lib/db/schema";
import { adminProductSchema } from "@/lib/validation/admin";

export async function GET() {
  const { response } = await requireAdminApiSession();
  if (response) return response;

  const list = await getAllProductsWithVariants({ includeInactive: true });
  return NextResponse.json({ ok: true, products: list });
}

export async function POST(request: Request) {
  const { response } = await requireAdminApiSession();
  if (response) return response;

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

    const [existing] = await db
      .select({ id: products.id })
      .from(products)
      .where(eq(products.slug, data.slug))
      .limit(1);

    if (existing) {
      return NextResponse.json(
        { ok: false, error: "A product with this slug already exists." },
        { status: 409 }
      );
    }

    const [inserted] = await db
      .insert(products)
      .values({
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
        createdAt: now,
        updatedAt: now,
      })
      .returning({ id: products.id });

    if (!inserted) {
      throw new Error("Product insert did not return an ID");
    }

    for (let i = 0; i < data.variants.length; i += 1) {
      const v = data.variants[i];
      await db.insert(productVariants).values({
        productId: inserted.id,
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
    revalidatePath(`/collections/${col.slug}`);
    revalidatePath(`/products/${data.slug}`);

    return NextResponse.json(
      { ok: true, id: inserted.id, slug: data.slug },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to create product:", err);
    return NextResponse.json(
      { ok: false, error: "Could not create product." },
      { status: 500 }
    );
  }
}
