"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Mail,
  Quote,
  X,
} from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

const QUOTES = [
  {
    text: "The secret of getting ahead is getting started.",
    author: "Mark Twain",
  },
  {
    text: "Make it work, make it right, make it fast.",
    author: "Kent Beck",
  },
  {
    text: "Simplicity is the soul of efficiency.",
    author: "Austin Freeman",
  },
];

const CALL_SLOTS = [
  "10:30 AM IST",
  "1:00 PM IST",
  "4:30 PM IST",
  "7:00 PM IST",
  "9:00 PM IST",
];

function getOrdinalSuffix(n: number) {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return "th";
  switch (n % 10) {
    case 1:
      return "st";
    case 2:
      return "nd";
    case 3:
      return "rd";
    default:
      return "th";
  }
}

export default function ContactSection({ id }: { id?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "ok" | "err";
    text: string;
    mailtoHref?: string;
  } | null>(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [visitorCount, setVisitorCount] = useState<number | null>(null);

  // Schedule a Free Call modal state
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [callDay, setCallDay] = useState("Tomorrow");
  const [callSlot, setCallSlot] = useState(CALL_SLOTS[2]);
  const [callTopic, setCallTopic] = useState("");
  const [callName, setCallName] = useState("");
  const [callEmail, setCallEmail] = useState("");
  const [callSending, setCallSending] = useState(false);
  const [callConfirmed, setCallConfirmed] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    const syncVisitor = async () => {
      try {
        const key = "manish_portfolio_visited";
        const alreadyCounted = sessionStorage.getItem(key) === "1";
        const res = await fetch("/api/visitors", {
          method: alreadyCounted ? "GET" : "POST",
        });
        if (!res.ok) return;
        const data = (await res.json()) as { count?: number };
        if (!cancelled && typeof data.count === "number") {
          setVisitorCount(data.count);
          if (!alreadyCounted) {
            sessionStorage.setItem(key, "1");
          }
        }
      } catch {
        // Ignore network errors silently
      }
    };
    syncVisitor();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  const sendViaFormSubmit = async (payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }): Promise<"sent" | "needs-activation" | "failed"> => {
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          _replyto: payload.email,
          _subject: payload.subject,
          message: payload.message,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        success?: boolean | string;
        message?: string;
      };
      if (res.ok && (json.success === true || json.success === "true")) {
        return "sent";
      }
      if (
        typeof json.message === "string" &&
        json.message.toLowerCase().includes("activat")
      ) {
        return "needs-activation";
      }
      return "failed";
    } catch {
      return "failed";
    }
  };

  const handleSubmitMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setSending(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "message", name, email, message }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        deliveredVia?: string;
      };

      if (!res.ok || !data.ok) {
        setFeedback({
          type: "err",
          text: data.error || "Could not send message. Please try again.",
        });
      } else {
        const subjectText = `Portfolio Inquiry from ${name}`;
        const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
          subjectText
        )}&body=${encodeURIComponent(
          `Hi Manish,\n\n${message}\n\nBest,\n${name} (${email})`
        )}`;

        if (data.deliveredVia && data.deliveredVia !== "logged") {
          setFeedback({
            type: "ok",
            text: `Message delivered to ${PROFILE.email}! I'll get back to you within 24 hours.`,
          });
          setName("");
          setEmail("");
          setMessage("");
        } else {
          const fsStatus = await sendViaFormSubmit({
            name,
            email,
            subject: subjectText,
            message,
          });

          if (fsStatus === "sent") {
            setFeedback({
              type: "ok",
              text: `Message sent directly to ${PROFILE.email}! I'll get back to you within 24 hours.`,
            });
            setName("");
            setEmail("");
            setMessage("");
          } else if (fsStatus === "needs-activation") {
            setFeedback({
              type: "ok",
              text: `Form activation email sent to ${PROFILE.email}. Click Activate once in Gmail to receive all future messages directly!`,
              mailtoHref,
            });
          } else {
            setFeedback({
              type: "ok",
              text: "Could not reach mail relay — click below to send directly via your email app.",
              mailtoHref,
            });
          }
        }
      }
    } catch {
      setFeedback({
        type: "err",
        text: "Network error — please try emailing directly.",
        mailtoHref: `mailto:${PROFILE.email}`,
      });
    } finally {
      setSending(false);
    }
  };

  const handleBookCall = async (e: React.FormEvent) => {
    e.preventDefault();
    setCallSending(true);
    setCallConfirmed(null);

    try {
      const slotLabel = `${callDay} at ${callSlot}`;
      const callMsg = `${
        callTopic || "30-minute strategy session"
      } — Preferred slot: ${slotLabel}`;

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "call",
          name: callName,
          email: callEmail,
          slot: slotLabel,
          message: callMsg,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        deliveredVia?: string;
      };
      if (res.ok && data.ok) {
        if (data.deliveredVia === "logged") {
          await sendViaFormSubmit({
            name: callName,
            email: callEmail,
            subject: `30-min Strategy Call Request (${slotLabel})`,
            message: callMsg,
          });
        }
        setCallConfirmed(slotLabel);
      }
    } finally {
      setCallSending(false);
    }
  };

  const activeQuote = QUOTES[quoteIdx];

  return (
    <div id={id} className="w-full space-y-5">
      {/* Main 2-Column Contact Grid (matching siddz.com structure) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        {/* LEFT CARD: Get in Touch */}
        <article className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h2
              className="text-xl font-bold m-0"
              style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
            >
              Get in Touch
            </h2>
            <p
              className="text-sm mt-1.5 mb-0 leading-relaxed"
              style={{ color: "var(--text)" }}
            >
              Choose your preferred method to connect and let&apos;s discuss
              your project.
            </p>

            {/* Interactive Connection Methods */}
            <div
              className="mt-5 divide-y border-y"
              style={{ borderColor: "var(--rule)" }}
            >
              {/* Row 1: Schedule a free call */}
              <button
                type="button"
                onClick={() => {
                  setCallConfirmed(null);
                  setCallModalOpen(true);
                }}
                className="group w-full py-3.5 px-1 flex items-center justify-between gap-3 text-left bg-transparent border-0 cursor-pointer transition-opacity hover:opacity-95"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors group-hover:border-[var(--ink)]"
                    style={{
                      borderColor: "var(--rule)",
                      color: "var(--mute)",
                      background: "var(--card-solid)",
                    }}
                  >
                    <Calendar className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-sm font-semibold leading-snug"
                      style={{ color: "var(--ink)" }}
                    >
                      Schedule a free call
                    </div>
                    <div
                      className="text-xs mt-0.5 truncate"
                      style={{ color: "var(--mute)" }}
                    >
                      30-minute strategy session
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: "var(--mute)" }}
                />
              </button>

              {/* Row 2: Direct Email + Copy button */}
              <div className="group w-full py-3.5 px-1 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 min-w-0 flex-1 no-underline"
                  style={{ textDecoration: "none" }}
                >
                  <span
                    className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors group-hover:border-[var(--ink)]"
                    style={{
                      borderColor: "var(--rule)",
                      color: "var(--mute)",
                      background: "var(--card-solid)",
                    }}
                  >
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-sm font-semibold leading-snug truncate"
                      style={{ color: "var(--ink)" }}
                    >
                      {PROFILE.email}
                    </div>
                    <div
                      className="text-xs mt-0.5 truncate"
                      style={{ color: "var(--mute)" }}
                    >
                      Quick inquiries &amp; questions
                    </div>
                  </div>
                </a>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    title="Copy email address"
                    aria-label="Copy email address"
                    className="w-7 h-7 rounded-md border flex items-center justify-center cursor-pointer transition-colors hover:border-[var(--ink)]"
                    style={{
                      borderColor: "var(--rule)",
                      color: "var(--mute)",
                      background: "var(--card-solid)",
                    }}
                  >
                    {copiedEmail ? (
                      <Check className="w-3.5 h-3.5" style={{ color: "var(--ink)" }} />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Open email client"
                    className="p-0.5 no-underline"
                    style={{ color: "var(--mute)", textDecoration: "none" }}
                  >
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>

              {/* Row 3: Connect on X */}
              <a
                href={PROFILE.socials.x}
                target="_blank"
                rel="noreferrer"
                className="group w-full py-3.5 px-1 flex items-center justify-between gap-3 no-underline"
                style={{ textDecoration: "none" }}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className="w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors group-hover:border-[var(--ink)]"
                    style={{
                      borderColor: "var(--rule)",
                      color: "var(--mute)",
                      background: "var(--card-solid)",
                    }}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-sm font-semibold leading-snug"
                      style={{ color: "var(--ink)" }}
                    >
                      Connect on X
                    </div>
                    <div
                      className="text-xs mt-0.5 truncate"
                      style={{ color: "var(--mute)" }}
                    >
                      Follow for updates &amp; insights
                    </div>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: "var(--mute)" }}
                />
              </a>
            </div>
          </div>

          {/* Availability & Response Badges */}
          <div className="mt-5 space-y-2 pt-1">
            <div
              className="flex items-center gap-2 text-xs"
              style={{ color: "var(--mute)" }}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>Replies within 24 hours</span>
            </div>
            <div
              className="flex items-center gap-2 text-xs"
              style={{ color: "var(--mute)" }}
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>Open to remote, freelance &amp; full-time</span>
            </div>
          </div>
        </article>

        {/* RIGHT CARD: Send a Message */}
        <article className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
          <div>
            <h2
              className="text-xl font-bold m-0"
              style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
            >
              Send a Message
            </h2>
            <p
              className="text-sm mt-1.5 mb-0 leading-relaxed"
              style={{ color: "var(--text)" }}
            >
              Prefer to write? Fill out the form and I&apos;ll get back to you
              within 24 hours.
            </p>
          </div>

          <form onSubmit={handleSubmitMessage} className="mt-4 space-y-3">
            <div>
              <label htmlFor="contact-name" className="sr-only">
                Full Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--ink)]"
                style={{
                  background: "var(--card-solid)",
                  borderColor: "var(--rule)",
                  color: "var(--ink)",
                }}
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="sr-only">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[var(--ink)]"
                style={{
                  background: "var(--card-solid)",
                  borderColor: "var(--rule)",
                  color: "var(--ink)",
                }}
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="sr-only">
                Your Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your Message"
                className="w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none resize-none transition-colors focus:border-[var(--ink)]"
                style={{
                  background: "var(--card-solid)",
                  borderColor: "var(--rule)",
                  color: "var(--ink)",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="w-full rounded-lg border px-4 py-2.5 text-sm font-medium inline-flex items-center justify-center gap-2 cursor-pointer transition-colors hover:border-[var(--ink)] disabled:opacity-60"
              style={{
                background: "var(--accent-soft)",
                borderColor: "var(--rule)",
                color: "var(--ink)",
              }}
            >
              <span>{sending ? "Sending..." : "Send Message"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {feedback && (
              <div
                className="rounded-lg border px-3 py-2 text-xs flex flex-wrap items-center justify-between gap-2"
                style={{
                  borderColor:
                    feedback.type === "ok" ? "var(--ink)" : "var(--rule)",
                  background: "var(--card-solid)",
                  color: "var(--ink)",
                }}
              >
                <span>{feedback.text}</span>
                {feedback.mailtoHref && (
                  <a
                    href={feedback.mailtoHref}
                    className="font-mono underline shrink-0"
                    style={{ color: "var(--ink)" }}
                  >
                    Open Email App →
                  </a>
                )}
              </div>
            )}
          </form>
        </article>
      </div>

      {/* Bottom Split Banner: Quote + Live Visitor Counter (matching siddz.com) */}
      <div className="glass-card rounded-2xl p-5 sm:px-6 sm:py-5 grid grid-cols-1 sm:grid-cols-[1.55fr_1fr] items-center gap-4">
        {/* Quote Side */}
        <button
          type="button"
          onClick={() => setQuoteIdx((prev) => (prev + 1) % QUOTES.length)}
          title="Click for next quote"
          className="text-left bg-transparent border-0 p-0 cursor-pointer group"
        >
          <div className="flex items-start gap-2.5">
            <Quote
              className="w-4 h-4 shrink-0 mt-0.5"
              style={{ color: "var(--mute)" }}
            />
            <div className="flex-1">
              <p
                className="text-sm m-0 leading-relaxed"
                style={{ color: "var(--ink)" }}
              >
                {activeQuote.text}
              </p>
              <p
                className="text-xs m-0 mt-1.5 text-right"
                style={{ color: "var(--mute)" }}
              >
                — {activeQuote.author}
              </p>
            </div>
          </div>
        </button>

        {/* Visitor Counter Side */}
        <div
          className="sm:border-l sm:pl-6 pt-3 sm:pt-0 border-t sm:border-t-0 flex items-center justify-start sm:justify-center text-sm"
          style={{ borderColor: "var(--rule)", color: "var(--text)" }}
        >
          <span>
            You are the{" "}
            <strong className="font-bold" style={{ color: "var(--ink)" }}>
              {visitorCount !== null ? (
                <>
                  {visitorCount.toLocaleString()}
                  <sup className="text-[10px] font-normal ml-0.5">
                    {getOrdinalSuffix(visitorCount)}
                  </sup>
                </>
              ) : (
                "—"
              )}
            </strong>{" "}
            visitor
          </span>
        </div>
      </div>

      {/* Interactive "Schedule a Free Call" Modal */}
      {callModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0, 0, 0, 0.58)" }}
          onClick={() => setCallModalOpen(false)}
        >
          <div
            className="glass-card w-full max-w-md rounded-2xl p-5 sm:p-6 shadow-2xl"
            style={{ background: "var(--card-solid)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  className="text-lg font-bold m-0"
                  style={{ color: "var(--ink)", fontFamily: "var(--pixel)" }}
                >
                  Schedule a Free Call
                </h3>
                <p className="text-xs m-0 mt-1" style={{ color: "var(--mute)" }}>
                  30-minute strategy session · Pick a preferred slot
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCallModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-lg border flex items-center justify-center cursor-pointer"
                style={{
                  borderColor: "var(--rule)",
                  color: "var(--ink)",
                  background: "var(--bg)",
                }}
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {callConfirmed ? (
              <div className="mt-5 space-y-3">
                <div
                  className="rounded-xl border p-4 text-sm"
                  style={{
                    borderColor: "var(--ink)",
                    background: "var(--bg)",
                    color: "var(--ink)",
                  }}
                >
                  <p className="font-semibold m-0">Call request saved</p>
                  <p className="text-xs m-0 mt-1" style={{ color: "var(--mute)" }}>
                    Preferred slot: {callConfirmed}. You can also confirm via email below.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                      `30-min Strategy Call (${callConfirmed})`
                    )}&body=${encodeURIComponent(
                      `Hi Manish,\n\nI'd like to schedule a 30-min strategy session for ${callConfirmed}.\nTopic: ${
                        callTopic || "Project discussion"
                      }\n\nBest,\n${callName}`
                    )}`}
                    className="flex-1 rounded-lg border px-3 py-2 text-xs font-medium text-center no-underline"
                    style={{
                      background: "var(--accent-soft)",
                      borderColor: "var(--ink)",
                      color: "var(--ink)",
                      textDecoration: "none",
                    }}
                  >
                    Confirm via Email App →
                  </a>
                  <button
                    type="button"
                    onClick={() => setCallModalOpen(false)}
                    className="rounded-lg border px-3 py-2 text-xs cursor-pointer"
                    style={{
                      borderColor: "var(--rule)",
                      color: "var(--mute)",
                      background: "var(--bg)",
                    }}
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookCall} className="mt-4 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {["Tomorrow", "This Week", "Weekend"].map((day) => (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setCallDay(day)}
                      className="px-2.5 py-1 rounded-md border text-xs cursor-pointer"
                      style={{
                        borderColor:
                          callDay === day ? "var(--ink)" : "var(--rule)",
                        background:
                          callDay === day ? "var(--accent-soft)" : "var(--bg)",
                        color: "var(--ink)",
                      }}
                    >
                      {day}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {CALL_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setCallSlot(slot)}
                      className="px-2.5 py-1 rounded-md border text-xs font-mono cursor-pointer"
                      style={{
                        borderColor:
                          callSlot === slot ? "var(--ink)" : "var(--rule)",
                        background:
                          callSlot === slot ? "var(--accent-soft)" : "var(--bg)",
                        color: "var(--ink)",
                      }}
                    >
                      {slot}
                    </button>
                  ))}
                </div>

                <input
                  type="text"
                  required
                  value={callName}
                  onChange={(e) => setCallName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-[var(--ink)]"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--rule)",
                    color: "var(--ink)",
                  }}
                />
                <input
                  type="email"
                  required
                  value={callEmail}
                  onChange={(e) => setCallEmail(e.target.value)}
                  placeholder="Your Email"
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-[var(--ink)]"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--rule)",
                    color: "var(--ink)",
                  }}
                />
                <input
                  type="text"
                  value={callTopic}
                  onChange={(e) => setCallTopic(e.target.value)}
                  placeholder="Topic (e.g., SaaS MVP, Full-Stack role, AI Agent)"
                  className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-[var(--ink)]"
                  style={{
                    background: "var(--bg)",
                    borderColor: "var(--rule)",
                    color: "var(--ink)",
                  }}
                />

                <button
                  type="submit"
                  disabled={callSending}
                  className="w-full rounded-lg border px-4 py-2 text-sm font-medium cursor-pointer transition-colors hover:border-[var(--ink)]"
                  style={{
                    background: "var(--accent-soft)",
                    borderColor: "var(--rule)",
                    color: "var(--ink)",
                  }}
                >
                  {callSending ? "Booking..." : "Request 30-Min Call →"}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
