import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface WhatsAppEnquiryPayload {
  source?: "enquiry" | "contact";
  summaryText?: string;
  customerName?: string;
  customerPhone?: string;
  loanType?: string;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function sanitizeDigits(value: string): string {
  return value.replace(/\D/g, "");
}

function normalizeTemplateParam(text: string): string {
  return text
    .replace(/\r?\n+/g, " | ")
    .replace(/\t+/g, " ")
    .replace(/ {2,}/g, " ")
    .trim()
    .slice(0, 1024);
}

async function sendViaMetaCloudApi({
  recipientDigits,
  summaryText,
}: {
  recipientDigits: string;
  summaryText: string;
}): Promise<{ ok: true; messageId?: string } | { ok: false; error: string }> {
  const token = process.env.META_WHATSAPP_TOKEN?.trim();
  const phoneNumberId = process.env.META_WHATSAPP_PHONE_NUMBER_ID?.trim();
  const apiVersion = process.env.META_WHATSAPP_API_VERSION?.trim() || "v21.0";
  const templateName = process.env.META_WHATSAPP_TEMPLATE_NAME?.trim();
  const templateLang = process.env.META_WHATSAPP_TEMPLATE_LANG?.trim() || "en";

  if (!token || !phoneNumberId) {
    return {
      ok: false,
      error: "META_WHATSAPP_TOKEN or META_WHATSAPP_PHONE_NUMBER_ID is missing.",
    };
  }

  const endpoint = `https://graph.facebook.com/${apiVersion}/${phoneNumberId}/messages`;

  const bodyPayload = templateName
    ? {
        messaging_product: "whatsapp",
        to: recipientDigits,
        type: "template",
        template: {
          name: templateName,
          language: { code: templateLang },
          components: [
            {
              type: "body",
              parameters: [
                {
                  type: "text",
                  text: normalizeTemplateParam(summaryText),
                },
              ],
            },
          ],
        },
      }
    : {
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipientDigits,
        type: "text",
        text: {
          preview_url: false,
          body: summaryText,
        },
      };

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bodyPayload),
  });

  const data = (await response.json().catch(() => null)) as {
    messages?: Array<{ id?: string }>;
    error?: { message?: string };
  } | null;

  if (!response.ok) {
    return {
      ok: false,
      error:
        data?.error?.message ||
        `Meta WhatsApp API returned HTTP ${response.status}.`,
    };
  }

  return {
    ok: true,
    messageId: data?.messages?.[0]?.id,
  };
}

async function sendViaTwilio({
  recipientDigits,
  summaryText,
}: {
  recipientDigits: string;
  summaryText: string;
}): Promise<{ ok: true; messageId?: string } | { ok: false; error: string }> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const authToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  const rawFrom = process.env.TWILIO_WHATSAPP_FROM?.trim();

  if (!accountSid || !authToken || !rawFrom) {
    return {
      ok: false,
      error:
        "TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, or TWILIO_WHATSAPP_FROM is missing.",
    };
  }

  const from = rawFrom.startsWith("whatsapp:")
    ? rawFrom
    : `whatsapp:${rawFrom.startsWith("+") ? rawFrom : `+${sanitizeDigits(rawFrom)}`}`;
  const to = `whatsapp:+${recipientDigits}`;

  const endpoint = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
  const auth = Buffer.from(`${accountSid}:${authToken}`).toString("base64");

  const formBody = new URLSearchParams({
    From: from,
    To: to,
    Body: summaryText,
  });

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Basic ${auth}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: formBody.toString(),
  });

  const data = (await response.json().catch(() => null)) as {
    sid?: string;
    message?: string;
  } | null;

  if (!response.ok) {
    return {
      ok: false,
      error: data?.message || `Twilio API returned HTTP ${response.status}.`,
    };
  }

  return {
    ok: true,
    messageId: data?.sid,
  };
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(request: Request) {
  let payload: WhatsAppEnquiryPayload;
  try {
    payload = (await request.json()) as WhatsAppEnquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, code: "INVALID_JSON", error: "Invalid JSON payload." },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const summaryText =
    typeof payload.summaryText === "string" ? payload.summaryText.trim() : "";
  if (!summaryText || summaryText.length > 3800) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        code: "INVALID_MESSAGE",
        error: "Enquiry message is empty or exceeds maximum length.",
      },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const recipientDigits =
    sanitizeDigits(process.env.WHATSAPP_RECIPIENT_NUMBER || "") || "919723074141";

  const hasMetaConfig = Boolean(
    process.env.META_WHATSAPP_TOKEN?.trim() &&
      process.env.META_WHATSAPP_PHONE_NUMBER_ID?.trim()
  );
  const hasTwilioConfig = Boolean(
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
      process.env.TWILIO_AUTH_TOKEN?.trim() &&
      process.env.TWILIO_WHATSAPP_FROM?.trim()
  );

  const requestedProvider = (process.env.WHATSAPP_PROVIDER || "")
    .trim()
    .toLowerCase();

  const useTwilio =
    requestedProvider === "twilio"
      ? hasTwilioConfig
      : !hasMetaConfig && hasTwilioConfig;
  const useMeta =
    requestedProvider === "meta"
      ? hasMetaConfig
      : hasMetaConfig && !useTwilio;

  if (!useMeta && !useTwilio) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        code: "WHATSAPP_NOT_CONFIGURED",
        error:
          "Meta WhatsApp Cloud API or Twilio credentials are not configured on the server yet.",
      },
      { status: 503, headers: CORS_HEADERS }
    );
  }

  const result = useTwilio
    ? await sendViaTwilio({ recipientDigits, summaryText })
    : await sendViaMetaCloudApi({ recipientDigits, summaryText });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        provider: useTwilio ? "twilio" : "meta",
        code: "PROVIDER_ERROR",
        error: result.error,
      },
      { status: 502, headers: CORS_HEADERS }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      configured: true,
      provider: useTwilio ? "twilio" : "meta",
      messageId: result.messageId,
      recipient: `+${recipientDigits}`,
    },
    { status: 200, headers: CORS_HEADERS }
  );
}
