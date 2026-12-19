import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { ensureDatabaseTables } from "@/lib/db/init";
import { enquiries } from "@/lib/db/schema";
import { createEnquirySchema } from "@/lib/validation/enquiry";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipHits.set(ip, recent);

  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits.entries()) {
      const kept = timestamps.filter((ts) => ts > windowStart);
      if (kept.length === 0) ipHits.delete(key);
      else ipHits.set(key, kept);
    }
  }

  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function generateReferenceCode(): string {
  const year = new Date().getUTCFullYear();
  const suffix = randomBytes(2).toString("hex").toUpperCase();
  return `ATH-${year}-${suffix}`;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries sent recently. Please try again shortly." },
      { status: 429 }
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

  // Honeypot silent drop for automated spam
  if (
    body &&
    typeof body === "object" &&
    "website" in body &&
    typeof (body as { website?: unknown }).website === "string" &&
    (body as { website: string }).website.trim().length > 0
  ) {
    return NextResponse.json(
      { ok: true, referenceCode: "ATH-RECEIVED" },
      { status: 200 }
    );
  }

  const parsed = createEnquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;
  const now = new Date().toISOString();
  const referenceCode = generateReferenceCode();

  try {
    await ensureDatabaseTables();

    const [inserted] = await db
      .insert(enquiries)
      .values({
        referenceCode,
        type: data.type,
        customerName: data.customerName,
        phone: data.phone,
        email: data.email?.trim() || null,
        city: data.city?.trim() || null,
        occasion: data.occasion?.trim() || null,
        estimatedQuantity: data.estimatedQuantity?.trim() || null,
        targetDispatchDate: data.targetDispatchDate?.trim() || null,
        message: data.message?.trim() || null,
        itemsJson:
          data.items && data.items.length > 0
            ? JSON.stringify(data.items)
            : null,
        status: "new",
        internalNotes: null,
        createdAt: now,
        updatedAt: now,
      })
      .returning({ id: enquiries.id });

    return NextResponse.json(
      {
        ok: true,
        referenceCode,
        enquiryId: inserted?.id ?? null,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Failed to save enquiry:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not save your enquiry right now. Please try WhatsApp Concierge directly.",
      },
      { status: 500 }
    );
  }
}
