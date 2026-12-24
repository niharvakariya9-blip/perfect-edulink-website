export const TARGET_ENQUIRY_EMAIL = "loans@perfectedulinkpvtltd.com";

export type EmailDeliveryStatus = "sent" | "activation_pending" | "failed";

export interface EmailDeliveryResult {
  status: EmailDeliveryStatus;
  recipient: string;
  provider?: string;
  messageId?: string;
  errorMessage?: string;
}

export interface EmailDispatchPayload {
  source: "enquiry" | "contact";
  subject: string;
  senderName: string;
  senderEmail: string;
  replyTo?: string;
  summaryText: string;
  fields: Record<string, string>;
}

export function buildMailtoUrl(
  email: string,
  subject: string,
  bodyText: string
): string {
  return `mailto:${email}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(bodyText)}`;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs = 5000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function sendEnquiryDirectToEmail(
  payload: EmailDispatchPayload
): Promise<EmailDeliveryResult> {
  // 1. Try server-side email API route first (SMTP / Resend / Web3Forms on Node/Vercel)
  const serverEndpoint =
    process.env.NEXT_PUBLIC_EMAIL_API_URL?.trim() || "/api/email-enquiry";
  try {
    const apiRes = await fetchWithTimeout(
      serverEndpoint,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
      4500
    );

    const contentType = apiRes.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      const apiData = (await apiRes.json()) as {
        ok?: boolean;
        code?: string;
        provider?: string;
        messageId?: string;
        error?: string;
      };

      if (apiRes.ok && apiData.ok) {
        return {
          status: "sent",
          recipient: TARGET_ENQUIRY_EMAIL,
          provider: apiData.provider || "server",
          messageId: apiData.messageId,
        };
      }

      if (
        apiRes.status !== 404 &&
        apiRes.status !== 405 &&
        apiRes.status !== 503 &&
        apiData.code !== "EMAIL_NOT_CONFIGURED"
      ) {
        return {
          status: "failed",
          recipient: TARGET_ENQUIRY_EMAIL,
          errorMessage: apiData.error || `Server error (HTTP ${apiRes.status}).`,
        };
      }
    }
  } catch {
    // Fall through to client-side static email providers
  }

  // 2. Send cleanly via Web3Forms on any static or dynamic host
  const web3Key =
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ||
    "8cc7892e-0c3d-4b3e-a7b9-6ddf647d19da";
  if (web3Key) {
    try {
      const web3Res = await fetchWithTimeout(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3Key,
            subject: payload.subject,
            from_name: payload.senderName,
            ...(payload.senderEmail.trim()
              ? { replyto: payload.senderEmail.trim() }
              : {}),
            ...payload.fields,
          }),
        },
        6000
      );
      const web3Data = (await web3Res.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;

      if (web3Res.ok && web3Data?.success) {
        return {
          status: "sent",
          recipient: TARGET_ENQUIRY_EMAIL,
          provider: "web3forms",
        };
      }

      if (web3Data?.message) {
        return {
          status: "failed",
          recipient: TARGET_ENQUIRY_EMAIL,
          errorMessage: web3Data.message,
        };
      }
    } catch {
      // Fall through to FormSubmit attempt below
    }
  }

  // 3. Direct static fallback via FormSubmit AJAX (short 3s timeout so UI never hangs)
  try {
    const formSubmitRes = await fetchWithTimeout(
      `https://formsubmit.co/ajax/${TARGET_ENQUIRY_EMAIL}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: payload.subject,
          ...(payload.senderEmail.trim()
            ? { _replyto: payload.senderEmail.trim() }
            : {}),
          _template: "table",
          _captcha: "false",
          ...payload.fields,
        }),
      },
      3000
    );

    const data = (await formSubmitRes.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;

    const msg = typeof data?.message === "string" ? data.message : "";
    const msgLower = msg.toLowerCase();

    if (
      formSubmitRes.ok &&
      (data?.success === true || data?.success === "true")
    ) {
      return {
        status: "sent",
        recipient: TARGET_ENQUIRY_EMAIL,
        provider: "formsubmit",
      };
    }

    if (
      msgLower.includes("activat") ||
      msgLower.includes("confirm") ||
      msgLower.includes("verify")
    ) {
      return {
        status: "activation_pending",
        recipient: TARGET_ENQUIRY_EMAIL,
        provider: "formsubmit",
        errorMessage: msg,
      };
    }

    return {
      status: "failed",
      recipient: TARGET_ENQUIRY_EMAIL,
      errorMessage:
        msg ||
        "Direct email credentials (SMTP / Web3Forms / Resend) are not configured on this host yet.",
    };
  } catch {
    return {
      status: "failed",
      recipient: TARGET_ENQUIRY_EMAIL,
      errorMessage:
        "Email server credentials (SMTP / Web3Forms / Resend) are not configured yet, and the public relay timed out.",
    };
  }
}
