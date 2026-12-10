# Mohammed Haris — Portfolio

Personal portfolio of Mohammed Haris, UI/UX Designer & Frontend Developer.
Next.js 16 (App Router) · Tailwind CSS 4 · Lenis · Motion · Resend.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in RESEND_API_KEY
npm run dev                  # http://localhost:3000
```

Checks: `npm run typecheck`, `npm run lint`, `npm run build`.

## Editing content

All copy lives in `src/data/` — pages read from it, so you rarely need to touch components.

| File | What it holds |
|---|---|
| `site.ts` | Name, title, email, phone, socials, hero text, CV path |
| `projects.ts` | Every project and case study (only verified facts) |
| `experience.ts` | Jobs, dates and resume bullet points |
| `profile.ts` | Profile summary, approach steps, tools, education, languages |
| `capabilities.ts` | "How I can help" areas |
| `faq.ts` | Home page FAQ |
| `image-sizes.ts` | Generated image dimensions — regenerate when adding project images |

Case-study sections without content are hidden in production. Run `npm run dev` to see
dashed "Information required" markers for what's still missing.

Images go in `public/images/projects/<slug>/`, the CV in `public/cv/`.

## Contact form

The form posts to a Server Action (`src/app/contact/actions.ts`) that sends through Resend.

| Variable | Purpose |
|---|---|
| `RESEND_API_KEY` | Required. Without it the form offers an "open in email app" fallback. |
| `CONTACT_TO_EMAIL` | Inbox for enquiries (defaults to the email in `site.ts`). |
| `CONTACT_FROM_EMAIL` | Sender on a Resend-verified domain. Until then `onboarding@resend.dev` is used, which only delivers to the Resend account's own email. |

Spam protection: a hidden honeypot field and a minimum fill time.

## Design system

Tokens are CSS variables in `src/app/globals.css` (light + dark via `data-theme` on `<html>`):
`bg`, `surface`, `ink`, `muted`, `line`, `accent` (fills), `accent-fg` (orange text — use this,
not `text-accent`, on light backgrounds for contrast). Display font: Anton; body: Inter Tight.

Shared pieces are in `src/components/ui/` (`Button`, `SectionHeading`, `Marquee`, `Reveal`, `PageHero`).
