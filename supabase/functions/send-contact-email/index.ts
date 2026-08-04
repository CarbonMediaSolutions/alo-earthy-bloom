import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

// Only the official Aló Accommodation origins may submit the form.
const ALLOWED_ORIGINS = [
  "https://aloaccommodation.com",
  "https://www.aloaccommodation.com",
  "https://alo.carbonmediasolutions.com",
  "https://alo-earthy-bloom.lovable.app",
];

const isAllowedOrigin = (origin: string | null): boolean => {
  if (!origin) return false;
  if (ALLOWED_ORIGINS.includes(origin)) return true;
  // Lovable preview/sandbox origins used while building & testing
  return /^https:\/\/[a-z0-9-]+\.lovable\.app$/.test(origin) ||
    /^http:\/\/localhost(:\d+)?$/.test(origin);
};

const buildCorsHeaders = (origin: string | null) => ({
  "Access-Control-Allow-Origin": isAllowedOrigin(origin) ? (origin as string) : "null",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
  "Vary": "Origin",
});

// --- Basic in-memory rate limiting (per warm instance) ---
const RATE_LIMIT_MAX = 3; // submissions
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000; // per hour
const MIN_INTERVAL_MS = 30 * 1000; // no two submissions within 30s
const hits = new Map<string, number[]>();

const rateLimited = (key: string): { limited: boolean; reason?: string } => {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length && now - recent[recent.length - 1] < MIN_INTERVAL_MS) {
    hits.set(key, recent);
    return { limited: true, reason: "Please wait a moment before sending another message." };
  }
  if (recent.length >= RATE_LIMIT_MAX) {
    hits.set(key, recent);
    return { limited: true, reason: "Too many messages sent. Please try again later." };
  }
  recent.push(now);
  hits.set(key, recent);
  // opportunistic cleanup
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (!v.some((t) => now - t < RATE_LIMIT_WINDOW_MS)) hits.delete(k);
    }
  }
  return { limited: false };
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
const LINK_RE = /(https?:\/\/|www\.)/gi;

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

interface ContactEmailRequest {
  name?: string;
  email?: string;
  message?: string;
  website?: string; // honeypot — must stay empty
}

const handler = async (req: Request): Promise<Response> => {
  const origin = req.headers.get("origin");
  const corsHeaders = buildCorsHeaders(origin);
  const json = (body: unknown, status: number) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }

  // Domain restriction
  if (!isAllowedOrigin(origin)) {
    console.warn("Blocked submission from disallowed origin:", origin);
    return json({ error: "Forbidden" }, 403);
  }

  try {
    let body: ContactEmailRequest;
    try {
      body = await req.json();
    } catch {
      return json({ error: "Invalid request." }, 400);
    }

    // 1. Honeypot — silently accept, never send
    if (typeof body.website === "string" && body.website.trim() !== "") {
      console.warn("Honeypot triggered — discarding submission");
      return json({ success: true }, 200);
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    // 2. Required fields
    if (!name || !email || !message) {
      return json({ error: "Please complete all fields." }, 400);
    }

    // 3. Field constraints
    if (name.length < 2 || name.length > 100) {
      return json({ error: "Please enter a valid name." }, 400);
    }
    if (email.length > 255 || !EMAIL_RE.test(email)) {
      return json({ error: "Please enter a valid email address." }, 400);
    }
    if (message.length < 20) {
      return json({ error: "Please tell us a little more (at least 20 characters)." }, 400);
    }
    if (message.length > 2000) {
      return json({ error: "Message is too long (maximum 2000 characters)." }, 400);
    }

    // 4. Excessive links
    const linkCount = (message.match(LINK_RE) ?? []).length;
    if (linkCount > 2) {
      console.warn("Rejected message with excessive links:", linkCount);
      return json({ error: "Your message contains too many links." }, 400);
    }

    // 5. Rate limiting (IP + email)
    const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
    for (const key of [`ip:${ip}`, `email:${email.toLowerCase()}`]) {
      const { limited, reason } = rateLimited(key);
      if (limited) {
        console.warn("Rate limited:", key);
        return json({ error: reason }, 429);
      }
    }

    console.log("Sending contact email from:", name);

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Aló Accommodation <onboarding@resend.dev>",
        to: ["reservations@aloaccommodation.com"],
        reply_to: email,
        subject: `New Contact Form Message from ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Message:</strong></p>
          <p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>
        `,
      }),
    });

    const emailResponse = await res.json();

    if (!res.ok) {
      throw new Error(emailResponse.message || "Failed to send email");
    }

    console.log("Email sent successfully");

    return json({ success: true }, 200);
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return json({ error: "Failed to send message. Please try again." }, 500);
  }
};

serve(handler);
