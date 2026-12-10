"use server";

import { headers } from "next/headers";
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

/**
 * Best-effort per-IP limit (per server instance). For a hard limit, also add a
 * Vercel Firewall rate-limit rule on POST /contact.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function sendEnquiry(_prev: EnquiryState, form: FormData): Promise<EnquiryState> {
  const values = readFields(form);

  // Bots fill the hidden honeypot field: pretend success, send nothing.
  if (String(form.get("hp_note") ?? "") !== "") return { status: "success" };

  // startedAt is set once when the form first appears (empty without JS).
  // A too-fast submit gets a real, visible retry message — never a fake success.
  const startedAt = Number(form.get("startedAt"));
  if (startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "invalid", errors: {}, values, formError: "That was quick! Please wait a moment and send again." };
  }

  const errors = validate(values);
  if (Object.keys(errors).length) return { status: "invalid", errors, values };

  // Only real send attempts count toward the limit (typo fixes don't).
  const ip = ((await headers()).get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) {
    return { status: "invalid", errors: {}, values, formError: "Too many messages in a short time. Please try again in a few minutes, or email me directly." };
  }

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
