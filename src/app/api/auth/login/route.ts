import { NextResponse } from "next/server";
import { z } from "zod";
import { DUMMY_PASSWORD_HASH, setSessionCookie, verifyPassword } from "@/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  rateLimitResponse,
  verifySameOrigin,
} from "@/lib/security";
import { prisma } from "@/lib/prisma";

const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required").toLowerCase(),
  password: z.string().min(1, "Password is required").max(128),
});

export async function POST(req: Request) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rl = await checkRateLimit(`login:${ip}`, 15, 60 * 1000, {
    failClosed: true,
  });
  if (!rl.allowed) {
    return rateLimitResponse(rl.retryAfterSec);
  }

  try {
    const body = await req.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid credentials" },
        { status: 400 }
      );
    }

    const { email, password } = parsed.data;
    const emailRl = await checkRateLimit(`login:email:${email}`, 8, 5 * 60 * 1000, {
      failClosed: true,
    });
    if (!emailRl.allowed) {
      return rateLimitResponse(emailRl.retryAfterSec);
    }

    const user = await prisma.user.findUnique({ where: { email } });

    const passwordValid = user
      ? verifyPassword(password, user.passwordHash)
      : verifyPassword(password, DUMMY_PASSWORD_HASH) && false;

    if (!user || !passwordValid) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    await setSessionCookie(user.id, user.role);
    return NextResponse.json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "Unable to sign in" },
      { status: 500 }
    );
  }
}
