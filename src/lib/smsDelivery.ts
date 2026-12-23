export const TARGET_SMS_DIGITS = "919723074141";
export const TARGET_SMS_DISPLAY = "+91 97230 74141";

export type SmsDeliveryStatus =
  | "sent"
  | "not_configured"
  | "static_host"
  | "failed";

export interface SmsDeliveryResult {
  status: SmsDeliveryStatus;
  recipient: string;
  provider?: string;
  messageId?: string;
  errorMessage?: string;
}

export function buildSmsHref(phoneDigits: string, bodyText: string): string {
  const cleanDigits = phoneDigits.replace(/\D/g, "");
  return `sms:+${cleanDigits}?body=${encodeURIComponent(bodyText)}`;
}

export async function sendEnquiryDirectToSms(payload: {
  source: "enquiry" | "contact";
  summaryText: string;
}): Promise<SmsDeliveryResult> {
  const endpoint =
    process.env.NEXT_PUBLIC_SMS_API_URL?.trim() || "/api/sms-enquiry";

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return {
        status: "static_host",
        recipient: TARGET_SMS_DISPLAY,
        errorMessage:
          "SMS backend API requires Vercel / Node.js hosting (not active on static GitHub Pages).",
      };
    }

    const data = (await response.json()) as {
      ok?: boolean;
      code?: string;
      provider?: string;
      messageId?: string;
      error?: string;
    };

    if (response.ok && data.ok) {
      return {
        status: "sent",
        recipient: TARGET_SMS_DISPLAY,
        provider: data.provider,
        messageId: data.messageId,
      };
    }

    if (response.status === 503 || data.code === "SMS_NOT_CONFIGURED") {
      return {
        status: "not_configured",
        recipient: TARGET_SMS_DISPLAY,
        errorMessage:
          data.error ||
          "SMS Gateway API key (Fast2SMS / MSG91 / Twilio) is not configured yet.",
      };
    }

    return {
      status: "failed",
      recipient: TARGET_SMS_DISPLAY,
      errorMessage: data.error || `SMS gateway returned HTTP ${response.status}.`,
    };
  } catch {
    return {
      status: "failed",
      recipient: TARGET_SMS_DISPLAY,
      errorMessage: "Unable to reach the SMS delivery endpoint.",
    };
  } finally {
    clearTimeout(timer);
  }
}
