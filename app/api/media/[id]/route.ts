import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { ensureDatabaseTables } from "@/lib/db/init";
import { media } from "@/lib/db/schema";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  await ensureDatabaseTables();

  const [row] = await db
    .select()
    .from(media)
    .where(eq(media.id, id))
    .limit(1);

  if (!row) {
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }

  const bytes = new Uint8Array(row.data);

  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": row.mimeType,
      "Content-Length": String(bytes.byteLength),
      "Cache-Control": "public, max-age=31536000, immutable",
      ETag: `"${row.id}"`,
    },
  });
}
