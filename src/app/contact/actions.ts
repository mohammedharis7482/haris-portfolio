"use server";

import { Resend } from "resend";
import { site } from "@/data/site";
import { readFields, validate, type EnquiryState } from "@/lib/enquiry";

/**
 * Sends a contact enquiry through Resend.
 *
 * Environment variables (see .env.example):
 *  - RESEND_API_KEY      required; without it the form falls back to mailto.
 *  - CONTACT_TO_EMAIL    inbox that receives enquiries (default: site.email).
 *  - CONTACT_FROM_EMAIL  sender on a domain verified in Resend. Until a domain
 *                        is verified, Resend's onboarding@resend.dev works but
 *                        can only deliver to the Resend account's own email.
 *
 * Spam protection: a hidden honeypot field and a minimum fill time. Server
 * Actions are public endpoints, so every field is re-validated here.
 */
const MIN_FILL_MS = 3000;

export async function sendEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const values = readFields(form);

  // Bots fill the hidden "company" field or submit instantly. Pretend success
  // so they get no signal, and send nothing. (startedAt is set by JS; it is
  // empty without JS, so only a present-and-too-fast value is rejected.)
  const startedAt = Number(form.get("startedAt"));
  const tooFast = startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS;
  if (String(form.get("company") ?? "") !== "" || tooFast) {
    return { status: "success" };
  }

  const errors = validate(values);
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { status: "error", reason: "unconfigured", values };

  const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 120);
  const subject = `Portfolio enquiry from ${oneLine(values.name)}${values.type ? ` — ${oneLine(values.type)}` : ""}`;
  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Enquiry type: ${values.type || "Not specified"}`,
    "",
    values.message,
    "",
    "—",
    "Sent from the contact form on your portfolio. Reply to this email to answer directly.",
  ].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL || `${site.name} Portfolio <onboarding@resend.dev>`,
      to: process.env.CONTACT_TO_EMAIL || site.email,
      replyTo: values.email,
      subject,
      text,
    });
    if (error) {
      console.error("[contact] Resend error:", error.name, error.message);
      return { status: "error", reason: "failed", values };
    }
    return { status: "success" };
  } catch (err) {
    console.error("[contact] send failed:", err);
    return { status: "error", reason: "failed", values };
  }
}
