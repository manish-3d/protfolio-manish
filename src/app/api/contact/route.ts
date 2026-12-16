import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  slot?: string;
  kind?: "message" | "call";
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const message = (body.message ?? "").trim();
    const slot = (body.slot ?? "").trim();
    const kind = body.kind === "call" ? "call" : "message";

    if (!name || name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name." },
        { status: 400 }
      );
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (kind === "message" && (!message || message.length < 4)) {
      return NextResponse.json(
        { error: "Please write a short message before sending." },
        { status: 400 }
      );
    }

    const recipient = process.env.CONTACT_TO_EMAIL || "manishkumar.intc@gmail.com";
    const subject =
      kind === "call"
        ? `30-min Strategy Call Request from ${name}`
        : `Portfolio Inquiry from ${name}`;

    const finalMessage = message || "Requested a 30-minute strategy call.";
    const textBody = [
      `Name: ${name}`,
      `Email: ${email}`,
      slot ? `Requested Slot: ${slot}` : null,
      `Type: ${kind === "call" ? "30-min Strategy Call" : "Direct Message"}`,
      "",
      finalMessage,
    ]
      .filter(Boolean)
      .join("\n");

    let deliveredVia: "smtp" | "resend" | "web3forms" | "webhook" | "logged" =
      "logged";

    // 1. Primary: SMTP via Nodemailer (Gmail App Password or custom SMTP host)
    const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD;
    const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER || recipient;

    if (smtpPass && smtpUser) {
      const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
      const smtpPort = Number(process.env.SMTP_PORT || "465");
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const htmlBody = `
        <div style="font-family: Arial, sans-serif; max-width: 560px; color: #111; line-height: 1.55;">
          <h2 style="margin: 0 0 12px; font-size: 18px;">${escapeHtml(subject)}</h2>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
          ${
            slot
              ? `<p style="margin: 4px 0;"><strong>Requested Slot:</strong> ${escapeHtml(slot)}</p>`
              : ""
          }
          <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 14px 0;" />
          <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(finalMessage)}</p>
        </div>
      `;

      await transporter.sendMail({
        from: `"${name.replaceAll('"', "")} via Portfolio" <${smtpUser}>`,
        to: recipient,
        replyTo: email,
        subject,
        text: textBody,
        html: htmlBody,
      });

      deliveredVia = "smtp";
    } else if (process.env.RESEND_API_KEY) {
      // 2. Fallback: Resend API
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from:
            process.env.CONTACT_FROM_EMAIL ||
            "Portfolio <onboarding@resend.dev>",
          to: [recipient],
          reply_to: email,
          subject,
          text: textBody,
        }),
      });

      if (resendRes.ok) {
        deliveredVia = "resend";
      }
    } else if (process.env.WEB3FORMS_ACCESS_KEY) {
      // 3. Fallback: Web3Forms API
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          subject,
          from_name: name,
          email,
          message: textBody,
        }),
      });
      if (w3Res.ok) {
        deliveredVia = "web3forms";
      }
    } else if (process.env.CONTACT_WEBHOOK_URL) {
      // 4. Optional Webhook fallback
      const hookRes = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message: finalMessage,
          slot,
          kind,
          timestamp: new Date().toISOString(),
        }),
      });
      if (hookRes.ok) {
        deliveredVia = "webhook";
      }
    }

    if (deliveredVia === "logged") {
      console.info("[portfolio-contact]", {
        kind,
        name,
        email,
        slot: slot || undefined,
        messageLength: finalMessage.length,
        at: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      ok: true,
      deliveredVia,
    });
  } catch (err) {
    console.error("[portfolio-contact] Delivery error:", err);
    return NextResponse.json(
      { error: "Could not deliver message right now. Please try emailing directly." },
      { status: 500 }
    );
  }
}
