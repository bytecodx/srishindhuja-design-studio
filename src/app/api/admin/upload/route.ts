import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import sharp from "sharp";
import { getCurrentUser } from "@/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
  verifySameOrigin,
} from "@/lib/security";

const MAX_FILE_BYTES = 4 * 1024 * 1024; // 4 MB

function hasValidImageMagicBytes(buf: Buffer): boolean {
  if (buf.length < 12) return false;
  // JPEG: FF D8 FF
  const isJpeg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  // PNG: 89 50 4E 47
  const isPng =
    buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  // WebP: RIFF....WEBP
  const isWebp =
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP";
  return isJpeg || isPng || isWebp;
}

export async function POST(req: Request) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (user.role !== "ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rl = await checkRateLimit(`admin-upload:${ip}`, 20, 60 * 1000);
  if (!rl.allowed) {
    return rateLimitResponse(rl.retryAfterSec);
  }

  const supabaseUrl = (
    process.env.SUPABASE_URL?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
    ""
  ).replace(/\/+$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const bucket = process.env.SUPABASE_STORAGE_BUCKET?.trim() || "product-images";

  if (!supabaseUrl || !serviceRoleKey) {
    return NextResponse.json(
      { error: "Storage service is not configured." },
      { status: 503 }
    );
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Please select an image file." },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: "Image must be under 4 MB." },
        { status: 400 }
      );
    }

    const rawBuffer = Buffer.from(await file.arrayBuffer());
    if (!hasValidImageMagicBytes(rawBuffer)) {
      return NextResponse.json(
        { error: "Unsupported file. Please upload a JPG, PNG, or WebP image." },
        { status: 400 }
      );
    }

    // Re-encode with sharp to strip EXIF metadata and target ~300 KB per photo
    const processedBuffer = await sharp(rawBuffer)
      .rotate()
      .resize(1000, 1333, { fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 80, progressive: true, mozjpeg: true })
      .toBuffer();

    const objectPath = `products/${randomUUID()}.jpg`;
    const uploadRes = await fetch(
      `${supabaseUrl}/storage/v1/object/${bucket}/${objectPath}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${serviceRoleKey}`,
          apikey: serviceRoleKey,
          "Content-Type": "image/jpeg",
          "x-upsert": "false",
        },
        body: new Uint8Array(processedBuffer),
      }
    );

    if (!uploadRes.ok) {
      return NextResponse.json(
        { error: "Failed to store image in cloud storage." },
        { status: 502 }
      );
    }

    return NextResponse.json(
      { url: `${supabaseUrl}/storage/v1/object/public/${bucket}/${objectPath}` },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to process uploaded image." },
      { status: 500 }
    );
  }
}
