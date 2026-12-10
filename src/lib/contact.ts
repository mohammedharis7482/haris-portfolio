import { site } from "@/data/site";

export type Enquiry = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

/**
 * No email/backend service is configured, so the contact form builds a
 * pre-filled mailto: link. To use a real service later (Resend, Formspree,
 * an API route…), replace the call in ContactForm with a fetch to it.
 */
export function buildMailto({ name, email, subject, message }: Enquiry) {
  const body = `${message}\n\n— ${name} (${email})`;
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
