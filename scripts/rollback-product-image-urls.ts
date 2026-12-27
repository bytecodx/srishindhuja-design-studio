import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { PrismaClient } from "@prisma/client";

const DEFAULT_BACKUP_PATH =
  "C:/Users/joelp/srishindhuja-backups/products-images-backup-2026-12-26T14-01-28-604Z.json";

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

export async function runRollbackProductImageUrls() {
  loadEnvIfPresent();

  if (process.env.CONFIRM_IMAGE_URL_ROLLBACK !== "YES") {
    throw new Error(
      "Refusing to rollback Production database: set CONFIRM_IMAGE_URL_ROLLBACK=YES to proceed."
    );
  }

  const backupPath =
    process.env.MIGRATION_BACKUP_PATH?.trim() || DEFAULT_BACKUP_PATH;
  const backup = JSON.parse(
    fs.readFileSync(backupPath, "utf8")
  ) as BackupProduct[];

  if (!Array.isArray(backup) || backup.length !== 117) {
    throw new Error("Backup must contain exactly 117 products.");
  }

  const backupMap = new Map<string, BackupProduct>();
  for (const row of backup) {
    if (!row.id || typeof row.imagesJson !== "string" || typeof row.colorsJson !== "string") {
      throw new Error(`Invalid backup record encountered.`);
    }
    JSON.parse(row.imagesJson);
    JSON.parse(row.colorsJson);
    backupMap.set(row.id, row);
  }
  if (backupMap.size !== 117) {
    throw new Error(
      `Expected 117 unique product IDs in backup, found ${backupMap.size}.`
    );
  }

  const prisma = new PrismaClient();
  try {
    const dbProducts = await prisma.product.findMany({
      select: { id: true },
    });
    if (dbProducts.length !== 117) {
      throw new Error(
        `Aborting rollback: expected 117 Production products, found ${dbProducts.length}.`
      );
    }
    for (const p of dbProducts) {
      if (!backupMap.has(p.id)) {
        throw new Error(`Aborting rollback: unexpected product ID ${p.id} in DB.`);
      }
    }

    await prisma.$transaction(
      async (tx) => {
        for (const [id, row] of backupMap.entries()) {
          await tx.product.update({
            where: { id },
            data: {
              imagesJson: row.imagesJson,
              colorsJson: row.colorsJson,
            },
          });
        }
      },
      { timeout: 60000 }
    );

    const restored = await prisma.product.findMany({
      select: { id: true, imagesJson: true, colorsJson: true },
    });
    for (const r of restored) {
      const expected = backupMap.get(r.id);
      if (
        !expected ||
        r.imagesJson !== expected.imagesJson ||
        r.colorsJson !== expected.colorsJson
      ) {
        throw new Error(`Post-rollback verification mismatch for ${r.id}`);
      }
    }

    console.log(
      `Rolled back and verified imagesJson & colorsJson for ${restored.length} products.`
    );
  } finally {
    await prisma.$disconnect();
  }
}

const isEntrypoint =
  Boolean(process.argv[1]) &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isEntrypoint) {
  runRollbackProductImageUrls().catch((err) => {
    console.error(err instanceof Error ? err.message : "Rollback failed.");
    process.exitCode = 1;
  });
}
