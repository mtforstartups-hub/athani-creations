import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { requireAdminApiSession } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { ensureDatabaseTables } from "@/lib/db/init";
import { media } from "@/lib/db/schema";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: Request) {
  const { response } = await requireAdminApiSession();
  if (response) return response;

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid multipart form upload." },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "Please select an image file to upload." },
      { status: 400 }
    );
  }

  if (!ALLOWED_MIME_TYPES.has(file.type)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Unsupported image format. Please upload JPG, PNG, WebP, or AVIF.",
      },
      { status: 400 }
    );
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Image must be smaller than 10 MB." },
      { status: 400 }
    );
  }

  const presetRaw = formData.get("preset");
  const preset = presetRaw === "banner" ? "banner" : "square";

  try {
    const inputBuffer = Buffer.from(await file.arrayBuffer());
    const pipeline = sharp(inputBuffer).rotate();

    const resized =
      preset === "banner"
        ? pipeline.resize(1600, 900, {
            fit: "inside",
            withoutEnlargement: true,
          })
        : pipeline.resize(1000, 1000, {
            fit: "inside",
            withoutEnlargement: true,
          });

    const { data, info } = await resized
      .webp({ quality: 80 })
      .toBuffer({ resolveWithObject: true });

    const id = randomUUID();
    const now = new Date().toISOString();

    await ensureDatabaseTables();
    await db.insert(media).values({
      id,
      filename: file.name || `${id}.webp`,
      mimeType: "image/webp",
      data,
      width: info.width,
      height: info.height,
      sizeBytes: data.byteLength,
      createdAt: now,
    });

    return NextResponse.json(
      {
        ok: true,
        id,
        url: `/api/media/${id}`,
        width: info.width,
        height: info.height,
        sizeBytes: data.byteLength,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to process image upload:", err);
    return NextResponse.json(
      { ok: false, error: "Failed to optimize and store image." },
      { status: 500 }
    );
  }
}
