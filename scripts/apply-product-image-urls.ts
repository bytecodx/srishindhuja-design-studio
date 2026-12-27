import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PrismaClient } from "@prisma/client";

const DEFAULT_MANIFEST_PATH =
  "C:/Users/joelp/.gemini/antigravity/brain/f0813b59-0e03-41bc-b567-4845587eb7e2/migration_manifest_141.json";
const DEFAULT_BACKUP_PATH =
  "C:/Users/joelp/srishindhuja-backups/products-images-backup-2026-12-26T14-01-28-604Z.json";
const DEFAULT_CHECKPOINT_PATH =
  "C:/Users/joelp/srishindhuja-backups/image-migration-checkpoint.json";
const EXPECTED_SUPABASE_ORIGIN = "https://xonpbeorcnrfwaqwfuay.supabase.co";
const EXPECTED_BUCKET_PREFIX = "/storage/v1/object/public/product-images/";

interface ManifestEntry {
  productId: string;
  productName: string;
  localPath: string;
  sha256: string;
  galleryPosition: number;
}

interface CheckpointEntry {
  sha256: string;
  publicUrl: string;
  verified: boolean;
  httpStatus: number;
}

interface BackupProduct {
  id: string;
  imagesJson: string;
  colorsJson: string;
}

function loadEnvIfPresent() {
  if (typeof process.loadEnvFile === "function") {
    try {
      process.loadEnvFile(".env");
    } catch {
      // Rely on process.env
    }
  }
}

function isValidPublicUrl(url: string, configuredOrigin: string): boolean {
  try {
    const u = new URL(url);
    return (
      u.protocol === "https:" &&
      u.origin === EXPECTED_SUPABASE_ORIGIN &&
      u.origin === configuredOrigin &&
      u.pathname.startsWith(EXPECTED_BUCKET_PREFIX)
    );
  } catch {
    return false;
  }
}

export async function runApplyProductImageUrls() {
  loadEnvIfPresent();

  if (process.env.CONFIRM_IMAGE_URL_DATABASE_UPDATE !== "YES") {
    throw new Error(
      "[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Refusing to update Production database: set CONFIRM_IMAGE_URL_DATABASE_UPDATE=YES to proceed."
    );
  }

  const configuredOrigin = new URL(
    process.env.SUPABASE_URL?.trim() ||
      process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ||
      ""
  ).origin;
  if (configuredOrigin !== EXPECTED_SUPABASE_ORIGIN) {
    throw new Error(
      `[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Unexpected Supabase origin: ${configuredOrigin}`
    );
  }

  const manifestPath =
    process.env.MIGRATION_MANIFEST_PATH?.trim() || DEFAULT_MANIFEST_PATH;
  const backupPath =
    process.env.MIGRATION_BACKUP_PATH?.trim() || DEFAULT_BACKUP_PATH;
  const checkpointPath =
    process.env.MIGRATION_CHECKPOINT_PATH?.trim() || DEFAULT_CHECKPOINT_PATH;

  const manifest = JSON.parse(
    fs.readFileSync(manifestPath, "utf8")
  ) as ManifestEntry[];
  const backup = JSON.parse(
    fs.readFileSync(backupPath, "utf8")
  ) as BackupProduct[];
  const checkpoint = JSON.parse(
    fs.readFileSync(checkpointPath, "utf8")
  ) as Record<string, CheckpointEntry>;

  if (!Array.isArray(manifest) || manifest.length !== 141) {
    throw new Error(
      "[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Manifest must contain exactly 141 entries."
    );
  }
  if (!Array.isArray(backup) || backup.length !== 117) {
    throw new Error(
      "[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Backup must contain exactly 117 products."
    );
  }

  // Require all 131 unique hashes to have valid Supabase URLs and return HTTP 200 image/* with non-empty body
  const uniqueHashes = new Set(manifest.map((m) => m.sha256));
  if (uniqueHashes.size !== 131) {
    throw new Error(
      `[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Expected 131 unique hashes, found ${uniqueHashes.size}.`
    );
  }

  for (const hash of uniqueHashes) {
    const cp = checkpoint[hash];
    if (
      !cp ||
      !cp.verified ||
      cp.httpStatus !== 200 ||
      typeof cp.publicUrl !== "string" ||
      !isValidPublicUrl(cp.publicUrl, configuredOrigin)
    ) {
      throw new Error(
        `[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Missing, unverified, or invalid-host checkpoint for hash ${hash}`
      );
    }

    const res = await fetch(cp.publicUrl, { method: "GET", cache: "no-store" });
    const ct = res.headers.get("content-type") || "";
    const body = Buffer.from(await res.arrayBuffer());
    if (res.status !== 200 || !ct.startsWith("image/") || body.length === 0) {
      throw new Error(
        `[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Pre-commit URL check failed (HTTP ${res.status}, type=${ct}, bytes=${body.length}) for ${cp.publicUrl}`
      );
    }
  }

  // Group manifest entries by product in exact gallery order
  const entriesByProduct = new Map<string, ManifestEntry[]>();
  for (const entry of manifest) {
    const list = entriesByProduct.get(entry.productId) || [];
    list.push(entry);
    entriesByProduct.set(entry.productId, list);
  }
  if (entriesByProduct.size !== 117) {
    throw new Error(
      `[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Expected 117 products in manifest, found ${entriesByProduct.size}.`
    );
  }

  const backupMap = new Map(backup.map((b) => [b.id, b]));
  if (backupMap.size !== 117) {
    throw new Error(
      "[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Duplicate product IDs found in backup."
    );
  }

  const prisma = new PrismaClient();
  let txCommitted = false;

  try {
    const dbProducts = await prisma.product.findMany({
      select: { id: true, imagesJson: true, colorsJson: true },
    });

    if (dbProducts.length !== 117) {
      throw new Error(
        `[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Expected 117 Production products, found ${dbProducts.length}.`
      );
    }

    const updates: { id: string; imagesJson: string; colorsJson: string }[] = [];
    for (const dbProd of dbProducts) {
      const bRow = backupMap.get(dbProd.id);
      const mEntries = entriesByProduct.get(dbProd.id);
      if (!bRow || !mEntries) {
        throw new Error(
          `[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Product ${dbProd.id} missing from backup or manifest.`
        );
      }
      if (
        dbProd.imagesJson !== bRow.imagesJson ||
        dbProd.colorsJson !== bRow.colorsJson
      ) {
        throw new Error(
          `[STAGE: PRE-TRANSACTION VALIDATION FAILED — ZERO DB WRITES] Production image fields for ${dbProd.id} differ from backup; aborting to preserve unexpected changes.`
        );
      }

      const ordered = [...mEntries].sort(
        (a, b) => a.galleryPosition - b.galleryPosition
      );
      const newImages = ordered.map((e) => checkpoint[e.sha256].publicUrl);

      const currentColors = JSON.parse(dbProd.colorsJson || "[]") as Array<
        Record<string, unknown>
      >;
      const nextColors =
        currentColors.length > 0
          ? [
              { ...currentColors[0], image: newImages[0] },
              ...currentColors.slice(1),
            ]
          : currentColors;

      updates.push({
        id: dbProd.id,
        imagesJson: JSON.stringify(newImages),
        colorsJson: JSON.stringify(nextColors),
      });
    }

    // Single atomic transaction updating all 117 products
    try {
      await prisma.$transaction(
        async (tx) => {
          for (const u of updates) {
            await tx.product.update({
              where: { id: u.id },
              data: {
                imagesJson: u.imagesJson,
                colorsJson: u.colorsJson,
              },
            });
          }
        },
        { maxWait: 15000, timeout: 120000 }
      );
      txCommitted = true;
    } catch (txErr) {
      const detail = txErr instanceof Error ? txErr.message : String(txErr);
      throw new Error(
        `[STAGE: TRANSACTION FAILED AND ROLLED BACK] Zero Production product records were modified. Cause: ${detail}`
      );
    }

    // Post-commit verification (transaction has already committed)
    try {
      const verifiedRows = await prisma.product.findMany({
        select: { id: true, imagesJson: true, colorsJson: true },
      });
      if (verifiedRows.length !== 117) {
        throw new Error(
          `Expected 117 products after commit, found ${verifiedRows.length}`
        );
      }
      const updateMap = new Map(updates.map((u) => [u.id, u]));
      for (const row of verifiedRows) {
        const expected = updateMap.get(row.id);
        if (
          !expected ||
          row.imagesJson !== expected.imagesJson ||
          row.colorsJson !== expected.colorsJson
        ) {
          throw new Error(`Image/color field mismatch for product ${row.id}`);
        }
      }

      console.log(
        `[STAGE: COMMITTED AND VERIFIED] Updated and verified ${verifiedRows.length} products with Supabase Storage URLs.`
      );
    } catch (verifyErr) {
      const detail =
        verifyErr instanceof Error ? verifyErr.message : String(verifyErr);
      throw new Error(
        `[STAGE: COMMITTED — POST-COMMIT VERIFICATION FAILED] CRITICAL: Production database changes HAVE ALREADY COMMITTED (transaction did NOT roll back). Verification failure: ${detail}. Recovery option: inspect Production and run CONFIRM_IMAGE_URL_ROLLBACK=YES npx tsx scripts/rollback-product-image-urls.ts (backup preserved at ${backupPath}).`
      );
    }
  } finally {
    await prisma.$disconnect();
    if (txCommitted) {
      console.log("Transaction state: COMMITTED.");
    }
  }
}

const isEntrypoint =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntrypoint) {
  runApplyProductImageUrls().catch((err) => {
    console.error(err instanceof Error ? err.message : "DB URL update failed.");
    process.exitCode = 1;
  });
}
