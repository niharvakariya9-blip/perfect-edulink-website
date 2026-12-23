import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

interface SmsEnquiryPayload {
  source?: "enquiry" | "contact";
  summaryText?: string;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function sanitizeDigits(value: string): string {
  return value.replace(/\D/g, "");
}

function toIndianTenDigits(digits: string): string {
  const clean = sanitizeDigits(digits);
  if (clean.length === 12 && clean.startsWith("91")) {
    return clean.slice(2);
  }
  return clean.slice(-10);
}

async function sendViaFast2Sms({
  recipientDigits,
  messageText,
}: {
  recipientDigits: string;
  messageText: string;
}): Promise<{ ok: true; messageId?: string } | { ok: false; error: string }> {
  const apiKey = process.env.FAST2SMS_API_KEY?.trim();
  if (!apiKey) {
    return { ok: false, error: "FAST2SMS_API_KEY is missing." };
  }

  const route = process.env.FAST2SMS_ROUTE?.trim() || "q";
  const senderId = process.env.FAST2SMS_SENDER_ID?.trim();
  const templateId = process.env.FAST2SMS_TEMPLATE_ID?.trim();
  const numbers = toIndianTenDigits(recipientDigits);

  const payload: Record<string, string> = {
    route,
    numbers,
    message: messageText.slice(0, 900),
    language: "english",
  };
  if (senderId) payload.sender_id = senderId;
  if (templateId) payload.template_id = templateId;

  const response = await fetch("https://www.fast2sms.com/dev/bulkV2", {
    method: "POST",
    headers: {
      authorization: apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = (await response.json().catch(() => null)) as {
    return?: boolean;
    request_id?: string;
    message?: string[] | string;
  } | null;

  if (!response.ok || !data?.return) {
    const errMsg = Array.isArray(data?.message)
      ? data.message.join(" ")
      : data?.message;
    return {
      ok: false,
      error: errMsg || `Fast2SMS returned HTTP ${response.status}.`,
    };
  }

  return { ok: true, messageId: data.request_id };
}

async function sendViaMsg91({
  recipientDigits,
  messageText,
}: {
  recipientDigits: string;
  messageText: string;
}): Promise<{ ok: true; messageId?: string } | { ok: false; error: string }> {
  const authKey = process.env.MSG91_AUTH_KEY?.trim();
  const flowId = process.env.MSG91_FLOW_ID?.trim();
  if (!authKey || !flowId) {
    return { ok: false, error: "MSG91_AUTH_KEY or MSG91_FLOW_ID is missing." };
  }

  const response = await fetch("https://control.msg91.com/api/v5/flow/", {
    method: "POST",
    headers: {
      authkey: authKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      template_id: flowId,
      sender: process.env.MSG91_SENDER_ID?.trim() || "PRFEDU",
      short_url: "0",
      recipients: [
        {
          mobiles: recipientDigits,
          details: messageText.slice(0, 900),
        },
      ],
    }),
  });

  const data = (await response.json().catch(() => null)) as {
    type?: string;
    message?: string;
    request_id?: string;
  } | null;

  if (!response.ok || data?.type === "error") {
    return {
      ok: false,
      error: data?.message || `MSG91 returned HTTP ${response.status}.`,
    };
  }

  return { ok: true, messageId: data?.request_id };
}

async function sendViaTwilioSms({
  recipientDigits,
  messageText,
}: {
  recipientDigits: string;
  messageText: string;
}): Promise<{ ok: true; messageId?: string } | { ok: false; error: string }> {
  const accountSid = process.env.TWILIO_ACCOUNT_SID?.trim();
  const authToken = process.env.TWILIO_AUTH_TOKEN?.trim();
  const fromNumber =
    process.env.TWILIO_SMS_FROM?.trim() || process.env.TWILIO_PHONE_NUMBER?.trim();

  if (!accountSid || !authToken || !fromNumber) {
    return {
      ok: false,
      error:
        "TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, or TWILIO_SMS_FROM is missing.",
    };
  }

  const endpoint = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`;
  const auth = Buffer.from(`${accountSid}:${authToken}`).toString("base64");

  const formBody = new URLSearchParams({
    From: fromNumber.replace(/^whatsapp:/, ""),
    To: `+${recipientDigits}`,
    Body: messageText.slice(0, 1500),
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
      error: data?.message || `Twilio SMS returned HTTP ${response.status}.`,
    };
  }

  return { ok: true, messageId: data?.sid };
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(request: Request) {
  let payload: SmsEnquiryPayload;
  try {
    payload = (await request.json()) as SmsEnquiryPayload;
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
      { ok: false, configured: true, code: "INVALID_MESSAGE", error: "SMS message is empty." },
      { status: 400, headers: CORS_HEADERS }
    );
  }

  const recipientDigits =
    sanitizeDigits(process.env.SMS_RECIPIENT_NUMBER || "") || "919723074141";

  const hasFast2Sms = Boolean(process.env.FAST2SMS_API_KEY?.trim());
  const hasMsg91 = Boolean(
    process.env.MSG91_AUTH_KEY?.trim() && process.env.MSG91_FLOW_ID?.trim()
  );
  const hasTwilioSms = Boolean(
    process.env.TWILIO_ACCOUNT_SID?.trim() &&
      process.env.TWILIO_AUTH_TOKEN?.trim() &&
      (process.env.TWILIO_SMS_FROM?.trim() ||
        process.env.TWILIO_PHONE_NUMBER?.trim())
  );

  const requestedProvider = (process.env.SMS_PROVIDER || "")
    .trim()
    .toLowerCase();

  let chosen: "fast2sms" | "msg91" | "twilio" | null = null;
  if (requestedProvider === "fast2sms" && hasFast2Sms) chosen = "fast2sms";
  else if (requestedProvider === "msg91" && hasMsg91) chosen = "msg91";
  else if (requestedProvider === "twilio" && hasTwilioSms) chosen = "twilio";
  else if (hasFast2Sms) chosen = "fast2sms";
  else if (hasMsg91) chosen = "msg91";
  else if (hasTwilioSms) chosen = "twilio";

  if (!chosen) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        code: "SMS_NOT_CONFIGURED",
        error:
          "SMS Gateway API key (Fast2SMS / MSG91 / Twilio SMS) is not configured on the server yet.",
      },
      { status: 503, headers: CORS_HEADERS }
    );
  }

  const result =
    chosen === "fast2sms"
      ? await sendViaFast2Sms({ recipientDigits, messageText: summaryText })
      : chosen === "msg91"
      ? await sendViaMsg91({ recipientDigits, messageText: summaryText })
      : await sendViaTwilioSms({ recipientDigits, messageText: summaryText });

  if (!result.ok) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        provider: chosen,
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
      provider: chosen,
      messageId: result.messageId,
      recipient: `+${recipientDigits}`,
    },
    { status: 200, headers: CORS_HEADERS }
  );
}
