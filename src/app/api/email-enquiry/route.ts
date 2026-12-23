import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface EmailEnquiryPayload {
  source?: "enquiry" | "contact";
  subject?: string;
  senderName?: string;
  senderEmail?: string;
  summaryText?: string;
}

export async function POST(request: Request) {
  let payload: EmailEnquiryPayload;
  try {
    payload = (await request.json()) as EmailEnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, code: "INVALID_JSON", error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (!resendKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        code: "EMAIL_NOT_CONFIGURED",
        error: "RESEND_API_KEY is not configured on the server.",
      },
      { status: 503 }
    );
  }

  const summaryText =
    typeof payload.summaryText === "string" ? payload.summaryText.trim() : "";
  if (!summaryText) {
    return NextResponse.json(
      { ok: false, configured: true, code: "INVALID_MESSAGE", error: "Message is empty." },
      { status: 400 }
    );
  }

  const toEmail =
    process.env.ENQUIRY_RECIPIENT_EMAIL?.trim() ||
    "loans@perfectedulinkpvtltd.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Perfect Edulink Website <onboarding@resend.dev>";

  const subject =
    typeof payload.subject === "string" && payload.subject.trim()
      ? payload.subject.trim()
      : "New Loan Consultancy Enquiry";

  const resendResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to:
        typeof payload.senderEmail === "string" && payload.senderEmail.trim()
          ? payload.senderEmail.trim()
          : undefined,
      subject,
      text: summaryText,
    }),
  });

  const data = (await resendResponse.json().catch(() => null)) as {
    id?: string;
    message?: string;
  } | null;

  if (!resendResponse.ok) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        code: "PROVIDER_ERROR",
        error:
          data?.message ||
          `Email provider returned HTTP ${resendResponse.status}.`,
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      configured: true,
      provider: "resend",
      messageId: data?.id,
      recipient: toEmail,
    },
    { status: 200 }
  );
}
