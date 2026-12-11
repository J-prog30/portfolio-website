import { portfolio } from "@/data/portfolio";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const maxMessageLength = 5000;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 6000) {
    return Response.json({ error: "Message is too large." }, { status: 413 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  if (!isRecord(payload)) {
    return Response.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const message =
    typeof payload.message === "string" ? payload.message.trim() : "";

  if (
    email.length > 254 ||
    !emailPattern.test(email) ||
    !message ||
    message.length > maxMessageLength
  ) {
    return Response.json(
      { error: "Enter a valid email and message." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error(
      "Contact form is missing RESEND_API_KEY or RESEND_FROM_EMAIL.",
    );
    return Response.json(
      { error: "Contact form is not configured." },
      { status: 503 },
    );
  }

  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [portfolio.email],
        subject: "New message from your portfolio",
        reply_to: email,
        text: `From: ${email}\n\n${message}`,
      }),
      cache: "no-store",
    });
  } catch (error) {
    console.error("Could not reach Resend to send contact email.", error);
    return Response.json(
      { error: "Email delivery is temporarily unavailable." },
      { status: 502 },
    );
  }

  if (!response.ok) {
    console.error(`Resend rejected contact email with status ${response.status}.`);
    return Response.json(
      { error: "Email delivery is temporarily unavailable." },
      { status: 502 },
    );
  }

  return Response.json({ success: true });
}
