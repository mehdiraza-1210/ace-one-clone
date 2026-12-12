import { NextResponse } from "next/server";
import { sendProposalEmails } from "@/lib/email";
import { prisma } from "@/lib/prisma";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { proposalApiSchema } from "@/lib/validations";

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const ip = getClientIp(request);
  const rateLimit = checkRateLimit("proposal", ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many requests. Please try again in ${rateLimit.retryAfterSeconds} seconds.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      }
    );
  }

  const parsed = proposalApiSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please check the highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot trap: silently succeed for automated bots without persisting or emailing.
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      { ok: true, message: "Thank you! Your request has been received." },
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

  try {
    const lead = await prisma.lead.create({
      data: {
        name: data.name,
        email: data.email.toLowerCase(),
        phone: data.phone,
        city: data.city || null,
        service: data.service,
        budget: data.budget || null,
        currency: data.currency,
        message: data.message || null,
        source: data.source,
        status: "NEW",
      },
    });

    let emailSent = false;
    try {
      const dispatch = await sendProposalEmails(lead);
      emailSent = dispatch.sent;
    } catch (emailError) {
      console.error(
        "[Proposal API] Resend dispatch error:",
        emailError instanceof Error ? emailError.name : "UnknownError"
      );
    }

    return NextResponse.json(
      {
        ok: true,
        leadId: lead.id,
        emailSent,
        message: "Thank you! Your request has been saved and our team has been notified.",
      },
      { status: 201 }
    );
  } catch (dbError) {
    console.error(
      "[Proposal API] Database write failed:",
      dbError instanceof Error ? dbError.name : "UnknownError"
    );
    return NextResponse.json(
      {
        ok: false,
        error: "We could not save your request right now. Please try again shortly.",
      },
      { status: 500 }
    );
  }
}
