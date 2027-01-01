import { NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
  verifySameOrigin,
} from "@/lib/security";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const rows = await prisma.review.findMany({
      orderBy: { createdAt: "desc" },
    });

    const reviews = rows.map((r) => ({
      id: r.id,
      initial: r.initial,
      author: r.author,
      quote: r.quote,
      rating: r.rating,
      createdAt: r.userId
        ? r.createdAt.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })
        : "Verified Family",
    }));

    return NextResponse.json(
      { reviews },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (err) {
    console.error("Failed to fetch reviews:", err);
    return NextResponse.json(
      { error: "Unable to load reviews" },
      { status: 500 }
    );
  }
}

const createReviewSchema = z.object({
  quote: z.string().trim().min(5, "Review must be at least 5 characters").max(600),
  rating: z.number().int().min(1).max(5).default(5),
});

export async function POST(req: Request) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }
  const ip = getClientIp(req);
  const rl = await checkRateLimit(`review:${ip}`, 10, 60 * 1000);
  if (!rl.allowed) return rateLimitResponse(rl.retryAfterSec);

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Please create an account or sign in to submit a review." },
      { status: 401 }
    );
  }

  const body = await req.json();
  const parsed = createReviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid review" },
      { status: 400 }
    );
  }

  const initial = user.name.trim().charAt(0).toUpperCase() || "U";
  const created = await prisma.review.create({
    data: {
      userId: user.id,
      initial,
      author: user.name.trim(),
      quote: parsed.data.quote,
      rating: parsed.data.rating,
    },
  });

  return NextResponse.json(
    {
      review: {
        id: created.id,
        initial: created.initial,
        author: created.author,
        quote: created.quote,
        rating: created.rating,
        createdAt: "Just now",
      },
    },
    { status: 201 }
  );
}
