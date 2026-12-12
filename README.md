# Mohammed Haris — Portfolio

Personal portfolio of Mohammed Haris, UI/UX Designer & Full-Stack Developer based in Qatar.

**Live site → [mohammed-haris-portfolio-two.vercel.app](https://mohammed-haris-portfolio-two.vercel.app)**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/home-dark.jpg">
  <img src="docs/home-light.jpg" alt="Portfolio home page: large 'Hello, I'm Mohammed Haris' headline beside a portrait on an orange panel.">
</picture>

<table>
  <tr>
    <td width="70%"><img src="docs/case-study.jpg" alt="Baladna Offer Mart case study header with project details."></td>
    <td width="30%"><img src="docs/mobile.jpg" alt="Home page on a phone."></td>
  </tr>
  <tr>
    <td align="center"><sub>Case study</sub></td>
    <td align="center"><sub>Mobile</sub></td>
  </tr>
</table>

## Highlights

- **Editorial design system:** Anton display type with Inter Tight, a single orange accent, and full light/dark themes with no flash on load.
- **Six case studies,** prerendered from one data file, with phone and dashboard galleries shown at their natural proportions.
- **Motion with restraint:** CSS entrance animations, scroll reveals that still show content without JavaScript, pausable marquees, Lenis smooth scrolling. All of it respects reduced-motion settings.
- **Working contact form:** a Next.js Server Action sends through Resend, with spam traps and an email-app fallback.
- **Print-ready resume page,** generated share images and icons, sitemap, and Vercel Analytics.
- **Lighthouse (mobile):** Accessibility 100 · Best Practices 100 · SEO 100 · Performance 93–97.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lenis · Resend · Vercel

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

Images go in `public/images/projects/<slug>/`. Each case study has its own share image
(`src/app/projects/[slug]/opengraph-image.tsx`), built from a small copy of the cover in
`assets/og-covers/<slug>.jpg`. Regenerate that copy when a cover changes, e.g.
`sips -s format jpeg -Z 1100 public/images/projects/<folder>/<cover> --out assets/og-covers/<slug>.jpg`.

Structured data (schema.org JSON-LD for the person, site, profile page and each case study)
lives in `src/lib/jsonld.tsx`.

### CV PDF

`public/cv/Mohammed-Haris-CV.pdf` is generated from the print-only page `/resume/print`, which
uses the same data files, so the CV always matches the site. After changing content:

```bash
npm run build && npm run start   # terminal 1
npm run cv                       # terminal 2 (uses your installed Chrome)
```

Update `portfolioUrl` in `src/data/site.ts` when the site moves to its final domain, then regenerate.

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
