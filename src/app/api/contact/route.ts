import { NextResponse, type NextRequest } from "next/server";
import { enquirySchema } from "@/lib/validations";
import { deliverEnquiry } from "@/lib/email";
import { rateLimit } from "@/lib/rate-limit";

const MAX_BODY_BYTES = 20_000;
const MIN_FILL_MS = 2_500;

function clientKey(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip") || "unknown";
}

function json(status: number, body: Record<string, unknown>, headers?: HeadersInit) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

export async function POST(request: NextRequest) {
  // Same-origin check: reject cross-site form posts.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return json(403, { ok: false, message: "Cross-origin requests are not accepted." });
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json(415, { ok: false, message: "Unsupported content type." });
  }

  const limit = rateLimit(`contact:${clientKey(request)}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!limit.allowed) {
    return json(
      429,
      { ok: false, message: "Too many enquiries were sent from this connection. Please wait a few minutes and try again." },
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return json(413, { ok: false, message: "Your message is too long. Please shorten it and try again." });
  }

  let payload: unknown;
  try {
    payload = JSON.parse(raw);
  } catch {
    return json(400, { ok: false, message: "The enquiry could not be read." });
  }

  const parsed = enquirySchema.safeParse(payload);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (key === "companyWebsite" || key === "startedAt") continue;
      errors[key] ??= issue.message;
    }
    // A filled honeypot is the only failure: treat as spam, silently.
    if (Object.keys(errors).length === 0) {
      return json(200, { ok: true });
    }
    return json(400, { ok: false, errors });
  }

  const enquiry = parsed.data;

  // Spam heuristics: honeypot filled or the form was completed implausibly fast.
  // Respond as if accepted so automated senders learn nothing, but deliver nothing.
  const tooFast = typeof enquiry.startedAt === "number" && Date.now() - enquiry.startedAt < MIN_FILL_MS;
  if (enquiry.companyWebsite || tooFast) {
    console.warn("[enquiry] Dropped as probable spam", { honeypot: Boolean(enquiry.companyWebsite), tooFast });
    return json(200, { ok: true });
  }

  const result = await deliverEnquiry(enquiry);
  if (!result.ok) {
    return json(result.reason === "not-configured" ? 503 : 502, {
      ok: false,
      message:
        result.reason === "not-configured"
          ? "Online enquiries are temporarily unavailable. Please try again later."
          : "Your enquiry could not be delivered right now. Please try again in a moment.",
    });
  }

  return json(200, { ok: true });
}

export function GET() {
  return json(405, { ok: false, message: "Method not allowed." }, { Allow: "POST" });
}
