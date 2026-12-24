import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const dynamic = "force-dynamic";

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB

function normalizeIndianMobile(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid form submission." },
      { status: 400 }
    );
  }

  const fullName = String(form.get("fullName") ?? "").trim();
  const email = String(form.get("email") ?? "").trim();
  const mobileRaw = String(form.get("mobileNumber") ?? "").trim();
  const jobPosition = String(form.get("jobPosition") ?? "").trim();
  const qualification = String(form.get("qualification") ?? "").trim();
  const workExperience = String(form.get("workExperience") ?? "").trim();
  const coverMessage = String(form.get("coverMessage") ?? "").trim();
  const resumeEntry = form.get("resume");

  if (fullName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name (at least 2 characters)." },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }
  const normalizedMobile = normalizeIndianMobile(mobileRaw);
  if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid 10-digit Indian mobile number." },
      { status: 400 }
    );
  }
  if (!jobPosition || !qualification || !workExperience) {
    return NextResponse.json(
      { ok: false, error: "Job Position, Qualification, and Work Experience are required." },
      { status: 400 }
    );
  }

  if (!(resumeEntry instanceof File) || resumeEntry.size === 0) {
    return NextResponse.json(
      { ok: false, error: "Please upload your resume in PDF format." },
      { status: 400 }
    );
  }

  const isPdfName = resumeEntry.name.toLowerCase().endsWith(".pdf");
  const isPdfMime =
    resumeEntry.type === "application/pdf" || resumeEntry.type === "";
  if (!isPdfName || !isPdfMime) {
    return NextResponse.json(
      { ok: false, error: "Only PDF resume files (.pdf) are accepted." },
      { status: 400 }
    );
  }
  if (resumeEntry.size > MAX_RESUME_BYTES) {
    return NextResponse.json(
      { ok: false, error: "Resume PDF size must be 5 MB or less." },
      { status: 400 }
    );
  }

  const pdfBuffer = Buffer.from(await resumeEntry.arrayBuffer());
  if (pdfBuffer.subarray(0, 5).toString("ascii") !== "%PDF-") {
    return NextResponse.json(
      { ok: false, error: "Uploaded file is not a valid PDF document." },
      { status: 400 }
    );
  }

  const applicationId = `APP-${Date.now().toString(36).toUpperCase()}`;
  const safeName = fullName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

  let storedInDatabase = false;
  try {
    const storageDir = path.join(process.cwd(), "data", "career-applications");
    await mkdir(storageDir, { recursive: true });
    const resumeFileName = `${applicationId}-${safeName || "applicant"}.pdf`;
    await writeFile(path.join(storageDir, resumeFileName), pdfBuffer);
    await writeFile(
      path.join(storageDir, `${applicationId}-${safeName || "applicant"}.json`),
      `${JSON.stringify(
        {
          applicationId,
          submittedAt: new Date().toISOString(),
          fullName,
          email,
          mobileNumber: `+91 ${normalizedMobile}`,
          jobPosition,
          qualification,
          workExperience,
          coverMessage,
          resumeFileName,
          resumeBytes: resumeEntry.size,
        },
        null,
        2
      )}\n`,
      "utf8"
    );
    storedInDatabase = true;
  } catch {
    storedInDatabase = false;
  }

  let emailed = false;
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  if (smtpUser && smtpPass) {
    try {
      const port = Number(process.env.SMTP_PORT || "465");
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST?.trim() || "smtp.gmail.com",
        port: Number.isFinite(port) ? port : 465,
        secure: port === 465,
        auth: { user: smtpUser, pass: smtpPass },
      });
      await transporter.sendMail({
        from:
          process.env.SMTP_FROM?.trim() ||
          `Perfect Edulink Careers <${smtpUser}>`,
        to:
          process.env.ENQUIRY_RECIPIENT_EMAIL?.trim() ||
          "loans@perfectedulinkpvtltd.com",
        replyTo: email,
        subject: `Career Application (${jobPosition}) — ${fullName}`,
        text: [
          `Application ID: ${applicationId}`,
          `Full Name: ${fullName}`,
          `Email: ${email}`,
          `Mobile: +91 ${normalizedMobile}`,
          `Position: ${jobPosition}`,
          `Qualification: ${qualification}`,
          `Work Experience: ${workExperience}`,
          coverMessage ? `Cover Message: ${coverMessage}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
        attachments: [
          {
            filename: `${safeName || "resume"}.pdf`,
            content: pdfBuffer,
            contentType: "application/pdf",
          },
        ],
      });
      emailed = true;
    } catch {
      emailed = false;
    }
  }

  // Forward application summary via Web3Forms if SMTP wasn't used
  if (!emailed) {
    const web3Key =
      process.env.WEB3FORMS_ACCESS_KEY?.trim() ||
      process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim() ||
      "8cc7892e-0c3d-4b3e-a7b9-6ddf647d19da";
    if (web3Key) {
      try {
        const w3Res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: web3Key,
            subject: `Career Application (${jobPosition}) — ${fullName}`,
            from_name: fullName,
            replyto: email,
            "Application ID": applicationId,
            "Full Name": fullName,
            "Email Address": email,
            "Mobile Number": `+91 ${normalizedMobile}`,
            "Job Position": jobPosition,
            Qualification: qualification,
            "Work Experience": workExperience,
            "Resume File": `${resumeEntry.name} (${(resumeEntry.size / 1024).toFixed(0)} KB — stored on server)`,
            ...(coverMessage ? { "Cover Message": coverMessage } : {}),
          }),
        });
        const w3Data = (await w3Res.json().catch(() => null)) as {
          success?: boolean;
        } | null;
        if (w3Res.ok && w3Data?.success) {
          emailed = true;
        }
      } catch {
        // Keep storedInDatabase state intact
      }
    }
  }

  if (!storedInDatabase && !emailed) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Server storage is read-only and SMTP email is not configured on this host.",
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    ok: true,
    applicationId,
    storedInDatabase,
    emailed,
  });
}
