/**
 * Contact form schema, shared by the client form and the server action.
 * Plain validation (no schema library) — the form is small.
 */

export const projectTypes = [
  "UI/UX design",
  "Website design & development",
  "Mobile app design",
  "Dashboard / SaaS product",
  "Full-time or contract role",
  "Something else",
] as const;

export const limits = { name: 100, email: 254, message: 5000, minMessage: 10 } as const;

export type EnquiryFields = {
  name: string;
  email: string;
  type: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof EnquiryFields, string>>;

export type EnquiryState =
  | { status: "idle" }
  | { status: "invalid"; errors: FieldErrors; values: EnquiryFields; formError?: string }
  | { status: "success" }
  /** Email service not configured or failed: the form offers a mailto fallback. */
  | { status: "error"; reason: "unconfigured" | "failed"; values: EnquiryFields };

// No spaces, quotes, brackets, commas or semicolons (Resend would reject them).
const EMAIL_RE = /^[^\s@<>()[\],;:"']+@[^\s@<>()[\],;:"']+\.[^\s@<>()[\],;:"']{2,}$/;

export function readFields(form: FormData): EnquiryFields {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  return { name: get("name"), email: get("email"), type: get("type"), message: get("message") };
}

export function validate(f: EnquiryFields): FieldErrors {
  const e: FieldErrors = {};
  if (!f.name) e.name = "Please enter your name.";
  else if (f.name.length > limits.name) e.name = `Please keep your name under ${limits.name} characters.`;

  if (!f.email) e.email = "Please enter your email address.";
  else if (f.email.length > limits.email || !EMAIL_RE.test(f.email)) e.email = "Please enter a valid email address.";

  if (f.type && !(projectTypes as readonly string[]).includes(f.type)) e.type = "Please choose an option from the list.";

  if (!f.message) e.message = "Please write a short message.";
  else if (f.message.length < limits.minMessage) e.message = "Could you add a little more detail?";
  else if (f.message.length > limits.message) e.message = `Please keep your message under ${limits.message} characters.`;
  return e;
}
