import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  slot?: string;
  kind?: "message" | "call";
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

    let deliveredVia: "resend" | "web3forms" | "webhook" | "logged" = "logged";

    const subject =
      kind === "call"
        ? `30-min Strategy Call Request from ${name}`
        : `Portfolio Inquiry from ${name}`;

    const textBody = [
      `Name: ${name}`,
      `Email: ${email}`,
      slot ? `Requested Slot: ${slot}` : null,
      `Type: ${kind}`,
      "",
      message || "Requested a 30-minute strategy call.",
    ]
      .filter(Boolean)
      .join("\n");

    // 1. Resend integration (RESEND_API_KEY in Vercel/local env)
    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>",
          to: ["manishkumar.intc@gmail.com"],
          reply_to: email,
          subject,
          text: textBody,
        }),
      });

      if (resendRes.ok) {
        deliveredVia = "resend";
      }
    } else if (process.env.WEB3FORMS_ACCESS_KEY) {
      // 2. Web3Forms integration (WEB3FORMS_ACCESS_KEY in Vercel/local env)
      const w3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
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
      // 3. Optional Webhook fallback
      const hookRes = await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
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
        messageLength: message.length,
        at: new Date().toISOString(),
      });
    }

    return NextResponse.json({
      ok: true,
      deliveredVia,
    });
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
