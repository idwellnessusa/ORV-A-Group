import { NextRequest, NextResponse } from "next/server";

const TO_EMAIL = "hello@orveagroup.com";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, business, message } = body;

    // Server-side validation
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return NextResponse.json(
        { error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address." },
        { status: 400 }
      );
    }

    // ── Try Resend first (preferred) ──
    if (process.env.RESEND_API_KEY) {
      try {
        const { Resend } = await import("resend");
        const resend = new Resend(process.env.RESEND_API_KEY);

        await resend.emails.send({
          from: process.env.RESEND_FROM_EMAIL || "ORVÉA Group <onboarding@resend.dev>",
          to: [TO_EMAIL],
          replyTo: email,
          subject: `New Consultation Request — ${business || name}`,
          html: buildEmailHTML({ name, email, phone, business, message }),
        });

        return NextResponse.json({ success: true });
      } catch (resendErr) {
        console.error("Resend failed, trying fallback:", resendErr);
      }
    }

    // ── Fallback: Nodemailer (SMTP) ──
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      try {
        const nodemailer = await import("nodemailer");
        const transporter = nodemailer.default.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: process.env.SMTP_SECURE === "true",
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.SMTP_FROM || `"ORVÉA Group" <${process.env.SMTP_USER}>`,
          to: TO_EMAIL,
          replyTo: email,
          subject: `New Consultation Request — ${business || name}`,
          html: buildEmailHTML({ name, email, phone, business, message }),
        });

        return NextResponse.json({ success: true });
      } catch (smtpErr) {
        console.error("SMTP failed:", smtpErr);
      }
    }

    // ── No email provider configured ──
    // Log the inquiry so it's not lost, and return a special status
    console.log("═══ NEW CONSULTATION REQUEST ═══");
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Phone: ${phone || "—"}`);
    console.log(`Business: ${business || "—"}`);
    console.log(`Message: ${message}`);
    console.log("════════════════════════════════");

    // Return 200 so the frontend shows success (mailto fallback handles it)
    return NextResponse.json({
      success: true,
      note: "No email provider configured. Inquiry logged to server console. Set RESEND_API_KEY or SMTP_* env vars for email delivery.",
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// ── Luxury email template ──
function buildEmailHTML({
  name,
  email,
  phone,
  business,
  message,
}: {
  name: string;
  email: string;
  phone: string;
  business: string;
  message: string;
}) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { margin: 0; padding: 0; background: #12100e; color: #f5f0eb; font-family: 'Helvetica Neue', Arial, sans-serif; }
    .container { max-width: 600px; margin: 0 auto; padding: 48px 32px; }
    .logo { font-size: 20px; letter-spacing: 6px; color: #f5f0eb; font-weight: 300; margin-bottom: 8px; }
    .subtitle { font-size: 10px; letter-spacing: 3px; text-transform: uppercase; color: #7d7268; margin-bottom: 40px; }
    .divider { height: 1px; background: rgba(198,183,164,0.1); margin: 24px 0; }
    .label { font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: #7d7268; margin-bottom: 4px; }
    .value { font-size: 15px; color: #c6b7a4; font-weight: 300; margin-bottom: 20px; line-height: 1.6; }
    .message-text { font-size: 15px; color: #f5f0eb; font-weight: 300; line-height: 1.8; white-space: pre-wrap; }
    .footer { margin-top: 40px; font-size: 11px; color: rgba(198,183,164,0.3); letter-spacing: 1px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="logo">ORVÉA</div>
    <div class="subtitle">New Consultation Request</div>

    <div class="divider"></div>

    <div class="label">Name</div>
    <div class="value">${escapeHtml(name)}</div>

    <div class="label">Email</div>
    <div class="value"><a href="mailto:${escapeHtml(email)}" style="color: #c6b7a4; text-decoration: none;">${escapeHtml(email)}</a></div>

    ${phone ? `<div class="label">Phone</div><div class="value">${escapeHtml(phone)}</div>` : ""}
    ${business ? `<div class="label">Business</div><div class="value">${escapeHtml(business)}</div>` : ""}

    <div class="divider"></div>

    <div class="label">Message</div>
    <div class="message-text">${escapeHtml(message)}</div>

    <div class="divider"></div>

    <div class="footer">
      This inquiry was submitted through orveagroup.com
    </div>
  </div>
</body>
</html>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
