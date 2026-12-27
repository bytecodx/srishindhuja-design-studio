import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { sendRegistrationOtpEmail } from "@/lib/email/resend";
import {
  checkRateLimit,
  getClientIp,
  hashResetToken,
  rateLimitResponse,
  verifySameOrigin,
} from "@/lib/security";
import { prisma } from "@/lib/prisma";

const otpRequestSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Valid email is required").toLowerCase(),
  phone: z.string().trim().max(25).optional().default(""),
});

export async function POST(req: Request) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Forbidden origin" }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rl = await checkRateLimit(`reg-otp:${ip}`, 8, 60 * 1000, {
    failClosed: true,
  });
  if (!rl.allowed) {
    return rateLimitResponse(rl.retryAfterSec);
  }

  try {
    const body = await req.json();
    const parsed = otpRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const { name, email, phone } = parsed.data;

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists. Please sign in." },
        { status: 409 }
      );
    }

    const otp = String(randomInt(100000, 1000000));
    const otpHash = hashResetToken(otp);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes

    await prisma.$transaction([
      prisma.registrationOtp.updateMany({
        where: { email, used: false },
        data: { used: true },
      }),
      prisma.registrationOtp.create({
        data: {
          email,
          phone,
          channel: "email",
          otpHash,
          expiresAt,
        },
      }),
    ]);

    const res = await sendRegistrationOtpEmail({ email, name, otp });
    if (!res.sent) {
      if (process.env.NODE_ENV !== "production") {
        console.info(`[dev-only] Registration OTP for ${email}: ${otp}`);
      }
      return NextResponse.json(
        {
          error:
            "Unable to send verification email right now. Please verify your domain on resend.com/domains or try again later.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      ok: true,
      channel: "email",
      message: `Verification OTP sent to ${email}.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to send verification OTP" },
      { status: 500 }
    );
  }
}
