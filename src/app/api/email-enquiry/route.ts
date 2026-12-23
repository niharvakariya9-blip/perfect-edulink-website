import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface EmailEnquiryPayload {
  source?: "enquiry" | "contact";
  subject?: string;
  senderName?: string;
  senderEmail?: string;
  summaryText?: string;
  fields?: Record<string, string>;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(request: Request) {
  let payload: EmailEnquiryPayload;
  try {
    payload = (await request.json()) as EmailEnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, code: "INVALID_JSON", error: "Invalid JSON payload." },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const summaryText =
    typeof payload.summaryText === "string" ? payload.summaryText.trim() : "";
  if (!summaryText) {
    return NextResponse.json(
      { ok: false, configured: true, code: "INVALID_MESSAGE", error: "Message is empty." },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const toEmail =
    process.env.ENQUIRY_RECIPIENT_EMAIL?.trim() ||
    "loans@perfectedulinkpvtltd.com";
  const subject =
    typeof payload.subject === "string" && payload.subject.trim()
      ? payload.subject.trim()
      : "New Loan Consultancy Enquiry";
  const replyTo =
    typeof payload.senderEmail === "string" && payload.senderEmail.trim()
      ? payload.senderEmail.trim()
      : undefined;

  // 1. SMTP via Nodemailer (Gmail App Password or Domain SMTP)
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpUser && smtpPass) {
    try {
      const port = Number(process.env.SMTP_PORT || "465");
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST?.trim() || "smtp.gmail.com",
        port: Number.isFinite(port) ? port : 465,
        secure: port === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const info = await transporter.sendMail({
        from:
          process.env.SMTP_FROM?.trim() ||
          `Perfect Edulink Website <${smtpUser}>`,
        to: toEmail,
        replyTo,
        subject,
        text: summaryText,
      });

      return NextResponse.json(
        {
          ok: true,
          configured: true,
          provider: "smtp",
          messageId: info.messageId,
          recipient: toEmail,
        },
        { status: 200, headers: CORS_HEADERS }
      );
    } catch (err) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          code: "PROVIDER_ERROR",
          error:
            err instanceof Error
              ? err.message
              : "SMTP email delivery failed.",
        },
        { status: 502, headers: CORS_HEADERS }
      );
    }
  }

  // 2. Resend API
  const resendKey = process.env.RESEND_API_KEY?.trim();
  if (resendKey) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() ||
      "Perfect Edulink Website <onboarding@resend.dev>";

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: replyTo,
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
            `Resend API returned HTTP ${resendResponse.status}.`,
        },
        { status: 502, headers: CORS_HEADERS }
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
      { status: 200, headers: CORS_HEADERS }
    );
  }

  // 3. Web3Forms Server-Side Key
  const web3Key = process.env.WEB3FORMS_ACCESS_KEY?.trim();
  if (web3Key) {
    const web3Res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: web3Key,
        subject,
        from_name: payload.senderName || "Perfect Edulink Website",
        replyto: replyTo,
        ...(payload.fields || { message: summaryText }),
      }),
    });

    const web3Data = (await web3Res.json().catch(() => null)) as {
      success?: boolean;
      message?: string;
    } | null;

    if (!web3Res.ok || !web3Data?.success) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          code: "PROVIDER_ERROR",
          error:
            web3Data?.message ||
            `Web3Forms returned HTTP ${web3Res.status}.`,
        },
        { status: 502, headers: CORS_HEADERS }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        configured: true,
        provider: "web3forms",
        recipient: toEmail,
      },
      { status: 200, headers: CORS_HEADERS }
    );
  }

  return NextResponse.json(
    {
      ok: false,
      configured: false,
      code: "EMAIL_NOT_CONFIGURED",
      error:
        "Server SMTP, Resend, or Web3Forms email credentials are not configured yet.",
    },
    { status: 503, headers: CORS_HEADERS }
  );
}
