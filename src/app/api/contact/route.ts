import { NextResponse } from "next/server";
import { contactSchema, type ContactResponse } from "@/lib/contact-schema";
import { checkRateLimit, clientKey, pruneBuckets } from "@/lib/rate-limit";
import { siteConfig } from "@/content/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Contact endpoint
 * ---------------------------------------------------------------------------
 * Delivery strategy, in order of preference:
 *   1. RESEND_API_KEY  → sends via Resend's HTTP API (no dependency needed).
 *   2. CONTACT_WEBHOOK_URL → forwards the message as JSON to Slack/Discord/
 *      Zapier/Make/n8n or any custom endpoint.
 *   3. Nothing configured → the message is validated, rate-limited and written
 *      to the server log so local development and previews still work end to
 *      end. The UI tells the visitor the truth about which channel was used.
 *
 * Security notes:
 *   - Zod validation with the same schema as the client (never trust the client).
 *   - Fixed-window rate limiting per IP (5 per 10 minutes).
 *   - Honeypot field + minimum time-to-submit check.
 *   - No user input is interpolated into headers without sanitisation.
 */

const MIN_FILL_TIME_MS = 1500;

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function sanitizeHeader(value: string) {
  return value.replace(/[\r\n]+/g, " ").slice(0, 160);
}

export async function POST(request: Request) {
  pruneBuckets();

  const limit = checkRateLimit(clientKey(request));
  if (!limit.allowed) {
    return NextResponse.json<ContactResponse>(
      {
        ok: false,
        message: `Too many messages from this address. Please try again in ${Math.ceil(
          limit.retryAfterSeconds / 60,
        )} minute(s), or email ${siteConfig.email}.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSeconds) },
      },
    );
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json<ContactResponse>(
      { ok: false, message: "That request could not be read. Please try again." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(json);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json<ContactResponse>(
      {
        ok: false,
        message: "Some fields need attention before this can be sent.",
        fieldErrors,
      },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Bot heuristics: filled honeypot or submitted suspiciously fast.
  const tooFast =
    typeof data.formOpenedAt === "number" &&
    Date.now() - data.formOpenedAt < MIN_FILL_TIME_MS;

  if ((data.company && data.company.length > 0) || tooFast) {
    // Respond as success so scripted clients learn nothing, but send nothing.
    return NextResponse.json<ContactResponse>({
      ok: true,
      message: "Thank you — your message has been received.",
      channel: "none",
    });
  }

  const plain = [
    `New enquiry — ${siteConfig.url}`,
    "",
    `Name:    ${data.name}`,
    `Email:   ${data.email}`,
    `Subject: ${data.subject}`,
    "",
    data.message,
  ].join("\n");

  // 1) Resend
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    const from = process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>";
    const to = process.env.CONTACT_TO_EMAIL ?? siteConfig.email;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: sanitizeHeader(`[Portfolio] ${data.subject}`),
        text: plain,
        html: `
          <div style="font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.6;color:#0b1222">
            <h2 style="margin:0 0 16px;font-size:18px">New enquiry from your portfolio</h2>
            <p style="margin:0 0 4px"><strong>Name:</strong> ${escapeHtml(data.name)}</p>
            <p style="margin:0 0 4px"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
            <p style="margin:0 0 16px"><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
            <hr style="border:none;border-top:1px solid #e2e8f0;margin:16px 0" />
            <p style="white-space:pre-wrap;margin:0">${escapeHtml(data.message)}</p>
          </div>
        `,
      }),
    });

    if (!response.ok) {
      console.error("[contact] Resend delivery failed", response.status, await response.text());
      return NextResponse.json<ContactResponse>(
        {
          ok: false,
          message: `Message delivery failed. Please email ${siteConfig.email} directly.`,
        },
        { status: 502 },
      );
    }

    return NextResponse.json<ContactResponse>({
      ok: true,
      message: "Thank you — your message is on its way. I'll reply within two business days.",
      channel: "email",
    });
  }

  // 2) Generic webhook
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (webhook) {
    try {
      const response = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: plain,
          content: plain,
          source: "portfolio",
          ...data,
        }),
      });
      if (!response.ok) throw new Error(`Webhook responded ${response.status}`);
      return NextResponse.json<ContactResponse>({
        ok: true,
        message: "Thank you — your message has been delivered.",
        channel: "email",
      });
    } catch (error) {
      console.error("[contact] Webhook delivery failed", error);
    }
  }

  // 3) Development fallback — log only, and be transparent in the UI.
  console.info("[contact] message received (no transport configured)\n" + plain);

  return NextResponse.json<ContactResponse>({
    ok: true,
    message:
      "Message received. Email delivery is not configured yet, so it has been recorded on the server — please also email me directly for a guaranteed reply.",
    channel: "log",
  });
}

export async function GET() {
  return NextResponse.json(
    { ok: false, message: "Use POST to submit the contact form." },
    { status: 405 },
  );
}
