import React from "react";
import ContactSection from "@/components/contact/ContactSection";

export const metadata = {
  title: "Contact — Manish Kumar",
  description:
    "Get in touch with Manish Kumar — schedule a 30-minute call, email, or send a direct message.",
};

export default function ContactPage() {
  return (
    <div className="page-wide space-y-6">
      <div className="prose">
        <p className="label">Contact</p>
        <p>
          Open to remote, freelance, and full-time opportunities. Pick a slot,
          send an email, or leave a message below.
        </p>
      </div>
      <ContactSection />
    </div>
  );
}
