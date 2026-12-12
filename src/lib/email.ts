import type { Lead } from "@prisma/client";
import { getResendClient } from "./resend";

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getEmailSettings() {
  const brandName = process.env.NEXT_PUBLIC_BRAND_NAME || "{{BRAND_NAME}}";
  const fromEmail = process.env.RESEND_FROM_EMAIL || `${brandName} <onboarding@resend.dev>`;
  const adminEmail = process.env.CONTACT_TO_EMAIL || "";

  return { brandName, fromEmail, adminEmail };
}

export interface EmailDispatchResult {
  sent: boolean;
  skipped: boolean;
}

/**
 * Dispatches admin alert + user confirmation auto-reply for newly saved proposal/contact leads.
 */
export async function sendProposalEmails(lead: Lead): Promise<EmailDispatchResult> {
  if (!process.env.RESEND_API_KEY) {
    return { sent: false, skipped: true };
  }

  const resend = getResendClient();
  const { brandName, fromEmail, adminEmail } = getEmailSettings();

  const safeName = escapeHtml(lead.name);
  const safeEmail = escapeHtml(lead.email);
  const safePhone = escapeHtml(lead.phone);
  const safeCity = escapeHtml(lead.city || "Not specified");
  const safeService = escapeHtml(lead.service);
  const safeBudget = escapeHtml(
    lead.budget ? `${lead.budget} (${lead.currency})` : "Not specified"
  );
  const safeSource = escapeHtml(lead.source);
  const safeMessage = escapeHtml(lead.message || "No additional notes provided.");

  const tasks: Promise<unknown>[] = [
    resend.emails.send({
      from: fromEmail,
      to: lead.email,
      subject: `We received your request — ${brandName}`,
      html: `
        <div style="font-family: Inter, system-ui, sans-serif; color: #1b1740; line-height: 1.6; max-width: 600px;">
          <h2 style="margin-bottom: 12px;">Thanks, ${safeName}!</h2>
          <p>We have received your inquiry for <strong>${safeService}</strong> via ${escapeHtml(brandName)}.</p>
          <p>A senior strategist &amp; solutions architect is reviewing your brief and will follow up within <strong>24 business hours</strong>.</p>
          <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 20px 0;" />
          <p style="font-size: 13px; color: #5b5775;">
            Reference ID: ${escapeHtml(lead.id)}<br />
            Service: ${safeService}<br />
            Contact: ${safePhone}
          </p>
        </div>
      `,
    }),
  ];

  if (adminEmail) {
    tasks.push(
      resend.emails.send({
        from: fromEmail,
        to: adminEmail,
        replyTo: lead.email,
        subject: `[New Lead: ${lead.source}] ${lead.name} — ${lead.service}`,
        html: `
          <div style="font-family: Inter, system-ui, sans-serif; color: #1b1740; line-height: 1.5; max-width: 640px;">
            <h2 style="margin-bottom: 12px;">New Agency Lead (${safeSource})</h2>
            <table style="border-collapse: collapse; width: 100%; font-size: 14px;">
              <tr><td style="padding: 6px 0; font-weight: 600;">Name</td><td>${safeName}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: 600;">Email</td><td>${safeEmail}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: 600;">Phone / WhatsApp</td><td>${safePhone}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: 600;">City / Country</td><td>${safeCity}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: 600;">Service</td><td>${safeService}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: 600;">Estimated Budget</td><td>${safeBudget}</td></tr>
              <tr><td style="padding: 6px 0; font-weight: 600;">Source</td><td>${safeSource}</td></tr>
            </table>
            <div style="margin-top: 16px; padding: 12px; background: #faf5ff; border-radius: 8px;">
              <strong>Message / Goals:</strong>
              <p style="margin: 6px 0 0; white-space: pre-wrap;">${safeMessage}</p>
            </div>
          </div>
        `,
      })
    );
  }

  const results = await Promise.allSettled(tasks);
  const anySucceeded = results.some((result) => result.status === "fulfilled");
  for (const result of results) {
    if (result.status === "rejected") {
      console.error(
        "[Resend] Proposal email dispatch failed:",
        result.reason instanceof Error ? result.reason.name : "UnknownError"
      );
    }
  }

  return { sent: anySucceeded, skipped: false };
}

/**
 * Dispatches subscriber welcome auto-reply + optional admin notification via Resend.
 */
export async function sendNewsletterEmails(email: string): Promise<EmailDispatchResult> {
  if (!process.env.RESEND_API_KEY) {
    return { sent: false, skipped: true };
  }

  const resend = getResendClient();
  const { brandName, fromEmail, adminEmail } = getEmailSettings();
  const safeEmail = escapeHtml(email);

  const tasks: Promise<unknown>[] = [
    resend.emails.send({
      from: fromEmail,
      to: email,
      subject: `Welcome to Growth Notes — ${brandName}`,
      html: `
        <div style="font-family: Inter, system-ui, sans-serif; color: #1b1740; line-height: 1.6; max-width: 600px;">
          <h2 style="margin-bottom: 12px;">You're subscribed!</h2>
          <p>Thanks for joining <strong>Growth notes, monthly</strong> from ${escapeHtml(brandName)}.</p>
          <p>Once a month we share practical benchmarks on conversion design, Next.js performance, and applied AI workflows.</p>
        </div>
      `,
    }),
  ];

  if (adminEmail) {
    tasks.push(
      resend.emails.send({
        from: fromEmail,
        to: adminEmail,
        subject: `[Newsletter] New subscriber: ${email}`,
        html: `<p>New newsletter subscriber: <strong>${safeEmail}</strong></p>`,
      })
    );
  }

  const results = await Promise.allSettled(tasks);
  const anySucceeded = results.some((result) => result.status === "fulfilled");
  for (const result of results) {
    if (result.status === "rejected") {
      console.error(
        "[Resend] Newsletter email dispatch failed:",
        result.reason instanceof Error ? result.reason.name : "UnknownError"
      );
    }
  }

  return { sent: anySucceeded, skipped: false };
}
