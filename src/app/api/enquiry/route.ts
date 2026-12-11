import { Resend } from "resend";
import { enquiryRequestSchema, normalisePhone } from "@/lib/enquiry";
import { isRateLimited, markDelivered, wasRecentlyDelivered } from "@/lib/rate-limit";
import { site } from "@/lib/site";

export const runtime = "nodejs";

const MIN_FILL_TIME_MS = 1500;
const MAX_BODY_CHARS = 4000;

const callUs = `Please call us on ${site.phoneDisplay} instead.`;

function fail(status: number, message: string, fieldErrors?: Record<string, string[] | undefined>) {
  return Response.json({ ok: false, message, fieldErrors }, { status });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
}

function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host"))?.split(",")[0].trim();
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return fail(403, "This enquiry could not be accepted.");

  const ip =
    request.headers.get("x-real-ip") ?? request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isRateLimited(ip)) return fail(429, `Too many enquiries from this connection. ${callUs}`);

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_CHARS) return fail(413, "This enquiry is too long.");
    body = JSON.parse(raw);
  } catch {
    return fail(400, "This enquiry could not be read. Refresh the page and try again.");
  }

  const parsed = enquiryRequestSchema.safeParse(body);
  if (!parsed.success) {
    return fail(400, "Check the highlighted fields and try again.", parsed.error.flatten().fieldErrors);
  }

  const { name, phone: rawPhone, requirement, website, elapsed, submissionId } = parsed.data;
  const phone = normalisePhone(rawPhone);
  if (!phone) {
    return fail(400, "Check the highlighted fields and try again.", {
      phone: ["Enter a 10-digit mobile number, or add your country code."],
    });
  }

  if (website !== "" || elapsed < MIN_FILL_TIME_MS) {
    return fail(400, `Your enquiry was not sent because it looked automated. Try again, or call ${site.phoneDisplay}.`);
  }

  const duplicateKey = `${phone}|${requirement}`;
  if (wasRecentlyDelivered(duplicateKey)) {
    return Response.json({ ok: true, duplicate: true });
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error("[enquiry] RESEND_API_KEY is not set, so no email was sent.");
    return fail(503, `Your enquiry was not sent because online enquiries are unavailable. ${callUs}`);
  }

  const rows = [
    ["Full name", name],
    ["Phone number", phone],
    ["Looking for", requirement],
  ] as const;

  try {
    const { error } = await new Resend(apiKey).emails.send(
      {
        from: process.env.ENQUIRY_FROM_EMAIL?.trim() || "Vistara Website <onboarding@resend.dev>",
        to: process.env.ENQUIRY_TO_EMAIL?.trim() || site.email,
        subject: `New enquiry: ${requirement} (${name})`,
        text: ["New website enquiry", "", ...rows.map(([label, value]) => `${label}: ${value}`)].join("\n"),
        html: `<div style="font-family:Arial,sans-serif;max-width:520px;color:#050505">
<h1 style="font-size:20px;margin:0;padding:20px;background:#050505;color:#E6C65A">New website enquiry</h1>
<table style="width:100%;border-collapse:collapse">${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:14px 20px;border-bottom:1px solid #ddd;color:#666">${label}</td><td style="padding:14px 20px;border-bottom:1px solid #ddd;font-weight:bold">${escapeHtml(value)}</td></tr>`,
          )
          .join("")}</table>
<p style="padding:8px 20px"><a href="tel:${phone}" style="color:#7a5f0e">Call ${escapeHtml(name)}</a></p></div>`,
      },
      { idempotencyKey: `enquiry/${submissionId}` },
    );
    if (error) {
      console.error("[enquiry] Resend rejected the email:", error.name, error.message);
      return fail(502, `Your enquiry was not sent because of a problem on our side. Try again, or call ${site.phoneDisplay}.`);
    }
  } catch (error) {
    console.error("[enquiry] Could not reach Resend:", error);
    return fail(502, `Your enquiry was not sent because of a problem on our side. Try again, or call ${site.phoneDisplay}.`);
  }

  markDelivered(duplicateKey);
  return Response.json({ ok: true });
}
