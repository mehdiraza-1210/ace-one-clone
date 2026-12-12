import { NextResponse } from "next/server";
import { sendNewsletterEmails } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { newsletterSchema } from "@/lib/validations";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const ip = getClientIp(request);
  const rateLimit = checkRateLimit("newsletter", ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many subscription attempts. Please retry in ${rateLimit.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      }
    );
  }

  const parsed = newsletterSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please enter a valid email address.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot trap: silently succeed for automated bots without persisting or emailing.
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      { ok: true, message: "You are subscribed to monthly growth notes." },
      { status: 200 }
    );
  }

  if (!process.env.DATABASE_URL) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Database is not configured yet. Add DATABASE_URL and DIRECT_URL to .env and run npx prisma migrate dev.",
      },
      { status: 503 }
    );
  }

  const normalizedEmail = data.email.toLowerCase();

  try {
    const subscriber = await prisma.subscriber.upsert({
      where: { email: normalizedEmail },
      update: { isActive: true },
      create: { email: normalizedEmail, isActive: true },
    });

    let emailSent = false;
    try {
      const dispatch = await sendNewsletterEmails(subscriber.email);
      emailSent = dispatch.sent;
    } catch (emailError) {
      console.error(
        "[Newsletter API] Resend dispatch error:",
        emailError instanceof Error ? emailError.name : "UnknownError"
      );
    }

    return NextResponse.json(
      {
        ok: true,
        email: subscriber.email,
        emailSent,
        message: "You are on the list — look out for our next monthly dispatch.",
      },
      { status: 201 }
    );
  } catch (dbError) {
    console.error(
      "[Newsletter API] Database write failed:",
      dbError instanceof Error ? dbError.name : "UnknownError"
    );
    return NextResponse.json(
      {
        ok: false,
        error: "Unable to complete your subscription right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
