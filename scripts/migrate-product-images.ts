import { createHash } from "crypto";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const DEFAULT_MANIFEST_PATH =
  "C:/Users/joelp/.gemini/antigravity/brain/f0813b59-0e03-41bc-b567-4845587eb7e2/migration_manifest_141.json";
const DEFAULT_CHECKPOINT_PATH =
  "C:/Users/joelp/srishindhuja-backups/image-migration-checkpoint.json";

interface ManifestEntry {
  productId: string;
  productName: string;
  localPath: string;
  filename: string;
  sizeBytes: number;
  sha256: string;
  galleryPosition: number;
}

interface CheckpointEntry {
  sha256: string;
  filename: string;
  publicUrl: string;
  uploadedAt: string;
  verified: boolean;
  httpStatus: number;
}

type CheckpointMap = Record<string, CheckpointEntry>;

function loadEnvIfPresent() {
  if (typeof process.loadEnvFile === "function") {
    try {
      process.loadEnvFile(".env");
    } catch {
      // Rely on process.env
    }
  }
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function isValidPublicUrl(url: string, allowedOrigin: string): boolean {
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" &&
      u.origin === allowedOrigin &&
      u.pathname.startsWith("/storage/v1/object/public/product-images/")
    );
  } catch {
    return false;
  }
}

function loadCheckpoint(
  checkpointPath: string,
  allowedOrigin: string
): CheckpointMap {
  if (!fs.existsSync(checkpointPath)) {
    return {};
  }
  const raw = fs.readFileSync(checkpointPath, "utf8");
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(
      `Corrupted checkpoint JSON at ${checkpointPath}. Refusing to overwrite.`
    );
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    throw new Error(`Invalid checkpoint structure at ${checkpointPath}.`);
  }
  const validated: CheckpointMap = {};
  for (const [hash, entry] of Object.entries(parsed)) {
    const e = entry as Partial<CheckpointEntry>;
    if (
      e &&
      e.sha256 === hash &&
      e.verified === true &&
      e.httpStatus === 200 &&
      typeof e.publicUrl === "string" &&
      isValidPublicUrl(e.publicUrl, allowedOrigin)
    ) {
      validated[hash] = e as CheckpointEntry;
    }
  }
  return validated;
}

function saveCheckpointAtomic(checkpointPath: string, data: CheckpointMap) {
  fs.mkdirSync(path.dirname(checkpointPath), { recursive: true });
  const tmpPath = `${checkpointPath}.tmp`;
  fs.writeFileSync(tmpPath, JSON.stringify(data, null, 2));
  fs.renameSync(tmpPath, checkpointPath);
}

async function verifyPublicImage(url: string): Promise<{ ok: boolean; status: number }> {
  try {
    const res = await fetch(url, { method: "GET", cache: "no-store" });
    const ct = res.headers.get("content-type") || "";
    const buf = Buffer.from(await res.arrayBuffer());
    return {
      ok: res.status === 200 && ct.startsWith("image/") && buf.length > 0,
      status: res.status,
    };
  } catch {
    return { ok: false, status: 0 };
  }
}

async function authenticateAdmin(baseUrl: string): Promise<string> {
  const email = process.env.ADMIN_EMAIL?.trim();
  const password = process.env.ADMIN_PASSWORD?.trim();
  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in environment.");
  }

  const res = await fetch(`${baseUrl}/api/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Origin: baseUrl,
    },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    throw new Error(`Admin authentication failed with HTTP ${res.status}.`);
  }
  const data = (await res.json()) as { user?: { role?: string } };
  if (data.user?.role !== "ADMIN") {
    throw new Error("Authenticated user does not have ADMIN role.");
  }
  const cookieHeader = res.headers.get("set-cookie") || "";
  const match = cookieHeader.match(/sds_session=[^;]+/);
  if (!match) {
    throw new Error("Session cookie missing from login response.");
  }
  return match[0];
}

export async function runMigrateProductImages() {
  loadEnvIfPresent();

  const baseUrl = (
    process.env.MIGRATION_BASE_URL?.trim() || "http://127.0.0.1:3000"
  ).replace(/\/+$/, "");
  const supabaseOrigin = new URL(
    process.env.SUPABASE_URL?.trim() ||
      process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
      ""
  ).origin;
  const manifestPath =
    process.env.MIGRATION_MANIFEST_PATH?.trim() || DEFAULT_MANIFEST_PATH;
  const checkpointPath =
    process.env.MIGRATION_CHECKPOINT_PATH?.trim() || DEFAULT_CHECKPOINT_PATH;

  const manifest = JSON.parse(
    fs.readFileSync(manifestPath, "utf8")
  ) as ManifestEntry[];
  if (!Array.isArray(manifest) || manifest.length !== 141) {
    throw new Error(
      `Expected 141 manifest entries, got ${Array.isArray(manifest) ? manifest.length : "invalid"}.`
    );
  }

  // Deduplicate by SHA-256 and validate every local file
  const uniqueByHash = new Map<string, { diskPath: string; filename: string }>();
  for (const entry of manifest) {
    const diskPath = path.join(
      process.cwd(),
      "public",
      entry.localPath.replace(/^\/+/, "")
    );
    if (!fs.existsSync(diskPath)) {
      throw new Error(`Missing source file: ${entry.localPath}`);
    }
    const buf = fs.readFileSync(diskPath);
    const actualHash = createHash("sha256").update(buf).digest("hex");
    if (actualHash !== entry.sha256) {
      throw new Error(`SHA-256 mismatch for ${entry.localPath}`);
    }
    if (!uniqueByHash.has(actualHash)) {
      uniqueByHash.set(actualHash, { diskPath, filename: entry.filename });
    }
  }

  if (uniqueByHash.size !== 131) {
    throw new Error(
      `Expected 131 unique SHA-256 hashes, got ${uniqueByHash.size}.`
    );
  }

  const checkpoint = loadCheckpoint(checkpointPath, supabaseOrigin);
  const sessionCookie = await authenticateAdmin(baseUrl);

  let uploaded = 0;
  let reused = 0;
  let failed = 0;
  let verified = 0;

  const PACE_MS = 3200; // <= 18.75 req/min to stay safely under 20 req/60s
  const MAX_RETRIES = 4;

  for (const [sha256, fileInfo] of uniqueByHash.entries()) {
    const existing = checkpoint[sha256];
    if (existing) {
      reused += 1;
      verified += 1;
      continue;
    }

    const fileBuf = fs.readFileSync(fileInfo.diskPath);
    let success = false;

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      try {
        const formData = new FormData();
        formData.append(
          "file",
          new Blob([fileBuf], { type: "image/jpeg" }),
          fileInfo.filename
        );

        const res = await fetch(`${baseUrl}/api/admin/upload`, {
          method: "POST",
          headers: {
            Cookie: sessionCookie,
            Origin: baseUrl,
          },
          body: formData,
        });

        if (res.status === 429) {
          const retryAfter = Number(res.headers.get("retry-after") || "60");
          const waitMs = Math.max(1, retryAfter) * 1000 + 500;
          console.warn(
            `Rate limited (429) on ${fileInfo.filename}; waiting ${Math.ceil(waitMs / 1000)}s (attempt ${attempt}/${MAX_RETRIES})`
          );
          await sleep(waitMs);
          continue;
        }

        if (res.status === 400 || res.status === 401 || res.status === 403) {
          console.error(
            `Permanent upload error HTTP ${res.status} on ${fileInfo.filename}; aborting retries.`
          );
          break;
        }

        if (!res.ok) {
          console.warn(
            `Transient upload error HTTP ${res.status} on ${fileInfo.filename} (attempt ${attempt}/${MAX_RETRIES})`
          );
          await sleep(attempt * 2000);
          continue;
        }

        const data = (await res.json()) as { url?: string };
        if (!data.url || !isValidPublicUrl(data.url, supabaseOrigin)) {
          console.error(`Invalid public URL returned for ${fileInfo.filename}`);
          break;
        }

        const check = await verifyPublicImage(data.url);
        if (!check.ok) {
          console.warn(
            `Public URL verification failed (HTTP ${check.status}) for ${fileInfo.filename}`
          );
          await sleep(attempt * 2000);
          continue;
        }

        checkpoint[sha256] = {
          sha256,
          filename: fileInfo.filename,
          publicUrl: data.url,
          uploadedAt: new Date().toISOString(),
          verified: true,
          httpStatus: check.status,
        };
        saveCheckpointAtomic(checkpointPath, checkpoint);

        uploaded += 1;
        verified += 1;
        success = true;
        break;
      } catch (err) {
        console.warn(
          `Network error uploading ${fileInfo.filename} (attempt ${attempt}/${MAX_RETRIES}):`,
          err instanceof Error ? err.message : String(err)
        );
        await sleep(attempt * 2000);
      }
    }

    if (!success) {
      failed += 1;
    }

    await sleep(PACE_MS);
  }

  console.log(
    JSON.stringify(
      {
        uploaded,
        reused,
        failed,
        verified,
        totalUniqueExpected: uniqueByHash.size,
        totalManifestEntries: manifest.length,
      },
      null,
      2
    )
  );

  if (failed > 0) {
    process.exitCode = 1;
  }
}

const isEntrypoint =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntrypoint) {
  runMigrateProductImages().catch((err) => {
    console.error(err instanceof Error ? err.message : "Image upload failed.");
    process.exitCode = 1;
  });
}
