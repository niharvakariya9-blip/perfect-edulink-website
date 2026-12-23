export type WhatsAppDeliveryStatus =
  | "sent"
  | "not_configured"
  | "static_host"
  | "failed";

export interface WhatsAppDeliveryResult {
  status: WhatsAppDeliveryStatus;
  provider?: string;
  messageId?: string;
  errorMessage?: string;
}

export interface WhatsAppDispatchPayload {
  source: "enquiry" | "contact";
  summaryText: string;
  customerName?: string;
  customerPhone?: string;
  loanType?: string;
}

export function buildWhatsAppWebUrl(
  whatsappDigits: string,
  summaryText: string
): string {
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(summaryText)}`;
}

export async function sendEnquiryDirectToWhatsApp(
  payload: WhatsAppDispatchPayload
): Promise<WhatsAppDeliveryResult> {
  const endpoint =
    process.env.NEXT_PUBLIC_WHATSAPP_API_URL?.trim() || "/api/whatsapp-enquiry";

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json")) {
      return {
        status: "static_host",
        errorMessage:
          "Server API is unavailable on static hosting. Deploy on Vercel with Meta WhatsApp Cloud API or Twilio credentials for automatic delivery.",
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
        provider: data.provider,
        messageId: data.messageId,
      };
    }

    if (response.status === 503 || data.code === "WHATSAPP_NOT_CONFIGURED") {
      return {
        status: "not_configured",
        errorMessage:
          data.error ||
          "Server WhatsApp API credentials are not configured yet.",
      };
    }

    return {
      status: "failed",
      errorMessage: data.error || `Delivery error (HTTP ${response.status}).`,
    };
  } catch {
    return {
      status: "failed",
      errorMessage:
        "Unable to reach the WhatsApp delivery endpoint. Please use the WhatsApp button below.",
    };
  }
}
