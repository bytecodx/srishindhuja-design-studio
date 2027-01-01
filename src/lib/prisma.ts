import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";

const CLOUDFLARE_CONTEXT_SYMBOL = Symbol.for("__cloudflare-context__");

interface CloudflareContextLike {
  env?: Record<string, unknown>;
  ctx?: object;
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

// In Cloudflare Workers, TCP sockets created by `pg` are bound to the active
// request context. Cache one PrismaClient per request `ctx` via WeakMap so
// queries within the same request reuse one pool, while separate requests never
// share sockets across I/O contexts.
const requestPrismaCache = new WeakMap<object, PrismaClient>();

function cleanEnvUrl(raw?: string): string | undefined {
  if (!raw) return undefined;
  return raw.trim().replace(/^["']|["',]+$/g, "");
}

function getCloudflareContextIfAvailable(): CloudflareContextLike | undefined {
  return (globalThis as Record<symbol, CloudflareContextLike | undefined>)[
    CLOUDFLARE_CONTEXT_SYMBOL
  ];
}

function createPrismaClient(connectionStringOverride?: string): PrismaClient {
  const connectionString =
    cleanEnvUrl(connectionStringOverride) ?? cleanEnvUrl(process.env.DATABASE_URL);
  const log =
    process.env.NODE_ENV === "development"
      ? (["error", "warn"] as const)
      : (["error"] as const);

  if (connectionString) {
    const isCfWorker = Boolean(getCloudflareContextIfAvailable());
    const adapter = new PrismaPg({
      connectionString,
      ...(isCfWorker
        ? {
            max: 2,
            idleTimeoutMillis: 5000,
            connectionTimeoutMillis: 10000,
          }
        : {}),
    });
    return new PrismaClient({ adapter, log: [...log] });
  }

  return new PrismaClient({ log: [...log] });
}

function getPrismaClient(): PrismaClient {
  const cfContext = getCloudflareContextIfAvailable();
  if (cfContext) {
    const key = cfContext.ctx ?? cfContext;
    const cached = requestPrismaCache.get(key);
    if (cached) {
      return cached;
    }
    const dbUrl =
      typeof cfContext.env?.DATABASE_URL === "string"
        ? cfContext.env.DATABASE_URL
        : undefined;
    const client = createPrismaClient(dbUrl);
    requestPrismaCache.set(key, client);
    return client;
  }

  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = createPrismaClient();
  }
  return globalForPrisma.prisma;
}

export const prisma: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getPrismaClient();
    const value = Reflect.get(client, prop, client);
    if (typeof value === "function") {
      return value.bind(client);
    }
    return value;
  },
});
