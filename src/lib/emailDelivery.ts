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
  timeoutMs = 8000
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
  // 1. Try server-side email API route first (when running on Node/Vercel with RESEND_API_KEY)
  try {
    const apiRes = await fetchWithTimeout(
      "/api/email-enquiry",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
      5000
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
    // Fall through to direct FormSubmit AJAX endpoint (used on static hosts or unconfigured local servers)
  }

  // 2. Direct static-compatible email submission to loans@perfectedulinkpvtltd.com via FormSubmit AJAX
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
          _replyto: payload.senderEmail,
          _template: "table",
          _captcha: "false",
          ...payload.fields,
        }),
      },
      8000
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
        `Email service returned HTTP ${formSubmitRes.status}. Please use the email button below.`,
    };
  } catch {
    return {
      status: "failed",
      recipient: TARGET_ENQUIRY_EMAIL,
      errorMessage:
        "Unable to reach the direct email service right now. Please use the email fallback below.",
    };
  }
}
