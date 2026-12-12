"use client";

import { useActionState, useEffect, useRef } from "react";
import { ArrowUpRight, Check, Loader2, Mail } from "lucide-react";
import { sendEnquiry } from "@/app/contact/actions";
import { limits, projectTypes, type EnquiryFields, type EnquiryState } from "@/lib/enquiry";
import { buildMailto } from "@/lib/contact";
import { cn } from "@/lib/cn";

const initial: EnquiryState = { status: "idle" };

const inputCls =
  "w-full border-0 border-b border-line bg-transparent px-0 py-4 text-lg text-ink outline-none transition-colors placeholder:text-muted focus:border-accent aria-invalid:border-red-600";

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
        {label}
        {optional && <span className="font-normal normal-case tracking-normal">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [state, action, pending] = useActionState(sendEnquiry, initial);
  // Time the form first appeared. Kept in a ref so it survives re-keys and
  // React's post-action form reset (re-written into the hidden input each render).
  const firstSeen = useRef(0);
  const startedRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!firstSeen.current) firstSeen.current = Date.now();
    if (startedRef.current) startedRef.current.value = String(firstSeen.current);
  });
  const statusRef = useRef<HTMLDivElement>(null);

  // Move focus to the result so screen-reader and keyboard users hear it.
  useEffect(() => {
    if (state.status === "success" || state.status === "error") statusRef.current?.focus();
    if (state.status === "invalid") {
      // Focus the first field with an error (or the form message) so it is announced.
      const bad = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
      (bad ?? statusRef.current)?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-6 rounded-[1.75rem] border border-line bg-surface p-8 outline-none md:p-12"
      >
        <span className="grid size-14 place-items-center rounded-full bg-accent text-accent-ink">
          <Check className="size-6" aria-hidden />
        </span>
        <h2 className="display text-[clamp(2.125rem,5vw,4rem)]">Message sent</h2>
        <p className="max-w-md text-base text-muted sm:text-lg">
          Thanks for reaching out. Your message is in my inbox and I&apos;ll reply to the email address you gave.
        </p>
      </div>
    );
  }

  const values: Partial<EnquiryFields> = "values" in state ? state.values : {};
  const errors = state.status === "invalid" ? state.errors : {};
  const err = (k: keyof EnquiryFields) =>
    errors[k] ? { "aria-invalid": true as const, "aria-describedby": `${k}-error` } : {};

  return (
    // Re-key on each result so inputs pick up the returned values.
    <form ref={formRef} key={JSON.stringify(values)} action={action} noValidate className="space-y-10">
      {state.status === "invalid" && state.formError && (
        <p ref={statusRef as React.RefObject<HTMLParagraphElement>} tabIndex={-1} role="alert" className="rounded-2xl border border-accent/60 bg-accent/10 p-5 font-semibold outline-none">
          {state.formError}
        </p>
      )}
      {state.status === "error" && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="rounded-2xl border border-accent/60 bg-accent/10 p-5 outline-none"
        >
          <p className="font-semibold">
            {state.reason === "unconfigured"
              ? "The contact form isn't connected yet."
              : "Sorry, your message couldn't be sent."}
          </p>
          <p className="mt-1 text-muted">You can send the same message from your email app instead:</p>
          <a
            href={buildMailto({
              name: state.values.name,
              email: state.values.email,
              subject: state.values.type ? `Enquiry: ${state.values.type}` : "Portfolio enquiry",
              message: state.values.message,
            })}
            className="mt-4 inline-flex items-center gap-2 font-semibold underline underline-offset-4 hover:text-accent-fg"
          >
            <Mail className="size-4" aria-hidden />
            Open in email app
          </a>
        </div>
      )}

      <div className="grid gap-10 md:grid-cols-2">
        <Field id="name" label="Your name" error={errors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            maxLength={limits.name}
            defaultValue={values.name}
            placeholder="Jane Doe"
            className={inputCls}
            {...err("name")}
          />
        </Field>
        <Field id="email" label="Email address" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={limits.email}
            defaultValue={values.email}
            placeholder="jane@company.com"
            className={inputCls}
            {...err("email")}
          />
        </Field>
      </div>

      <fieldset aria-describedby={errors.type ? "type-error" : undefined}>
        <legend className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
          What&apos;s it about? <span className="font-normal normal-case tracking-normal">(optional)</span>
        </legend>
        <div className="mt-4 flex flex-wrap gap-2">
          {projectTypes.map((t) => (
            <label key={t} className="cursor-pointer">
              <input
                type="radio"
                name="type"
                value={t}
                defaultChecked={values.type === t}
                className="peer sr-only"
              />
              <span className="inline-flex h-11 items-center rounded-full border border-line px-4 text-sm font-medium transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                {t}
              </span>
            </label>
          ))}
        </div>
        {errors.type && (
          <p id="type-error" className="mt-2 text-sm font-medium text-red-700 dark:text-red-400">
            {errors.type}
          </p>
        )}
      </fieldset>

      <Field id="message" label="Message" error={errors.message}>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          maxLength={limits.message}
          defaultValue={values.message}
          placeholder="Tell me a little about your project, timeline or the role."
          className={cn(inputCls, "resize-y")}
          {...err("message")}
        />
      </Field>

      {/* Spam traps: hidden from people, filled by bots. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="hp_note">Leave this field empty</label>
        <input id="hp_note" name="hp_note" tabIndex={-1} autoComplete="off" data-1p-ignore data-lpignore="true" />
      </div>
      <input ref={startedRef} type="hidden" name="startedAt" defaultValue="" />

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          aria-disabled={pending}
          onClick={(e) => pending && e.preventDefault()}
          className="group inline-flex h-14 items-center gap-3 rounded-full bg-accent pl-7 pr-2 text-sm font-semibold uppercase tracking-[0.08em] text-accent-ink transition-colors duration-300 hover:bg-ink hover:text-bg aria-disabled:cursor-wait aria-disabled:opacity-70"
        >
          {pending ? "Sending…" : "Send message"}
          <span className="grid size-10 place-items-center rounded-full bg-current/10 transition-transform duration-300 ease-out-expo group-hover:rotate-45">
            {pending ? <Loader2 className="size-4 animate-spin" aria-hidden /> : <ArrowUpRight className="size-4" aria-hidden />}
          </span>
        </button>
        <p className="text-sm text-muted">Your details are only used to reply to you.</p>
      </div>
    </form>
  );
}
