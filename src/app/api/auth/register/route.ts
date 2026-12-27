import { NextResponse } from "next/server";
import { z } from "zod";
import { hashPassword, setSessionCookie } from "@/lib/auth";
import {
  checkRateLimit,
  getClientIp,
  hashResetToken,
  rateLimitResponse,
  verifySameOrigin,
} from "@/lib/security";
import { prisma } from "@/lib/prisma";

const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Valid email is required").toLowerCase(),
  phone: z.string().trim().max(25).optional().default(""),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100),
  otp: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Please enter the 6-digit OTP"),
});

export async function POST(req: Request) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rl = await checkRateLimit(`register:${ip}`, 10, 60 * 1000, {
    failClosed: true,
  });
  if (!rl.allowed) {
    return rateLimitResponse(rl.retryAfterSec);
  }

  try {
    const body = await req.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const { name, email, phone, password, otp } = parsed.data;
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please sign in." },
        { status: 409 }
      );
    }

    const otpRecord = await prisma.registrationOtp.findFirst({
      where: {
        email,
        used: false,
        expiresAt: { gt: new Date() },
      },
      orderBy: { createdAt: "desc" },
    });

    if (!otpRecord || otpRecord.attempts >= 5) {
      return NextResponse.json(
        { error: "OTP expired or too many attempts. Please request a new OTP." },
        { status: 400 }
      );
    }

    if (otpRecord.otpHash !== hashResetToken(otp)) {
      await prisma.registrationOtp.update({
        where: { id: otpRecord.id },
        data: { attempts: { increment: 1 } },
      });
      return NextResponse.json(
        { error: "Invalid OTP. Please check the code and try again." },
        { status: 400 }
      );
    }

    const [user] = await prisma.$transaction([
      prisma.user.create({
        data: {
          name,
          email,
          phone,
          passwordHash: hashPassword(password),
          role: "CUSTOMER",
        },
        select: {
          id: true,
          name: true,
          email: true,
          phone: true,
          role: true,
        },
      }),
      prisma.registrationOtp.update({
        where: { id: otpRecord.id },
        data: { used: true },
      }),
    ]);

    await setSessionCookie(user.id, user.role);
    return NextResponse.json({ user }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Unable to create account" },
      { status: 500 }
    );
  }
}
