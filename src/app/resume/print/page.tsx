import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site, socials } from "@/data/site";
import { experience } from "@/data/experience";
import { projects, kindLabel } from "@/data/projects";
import { areasOfWork, education, languages, profileSummary, toolGroups } from "@/data/profile";
import "./cv.css";

/**
 * Print-optimised A4 CV, built from the same data as the site.
 * Not linked or indexed; `npm run cv` renders it to public/cv/Mohammed-Haris-CV.pdf.
 */
export const metadata: Metadata = {
  title: "CV",
  robots: { index: false, follow: false },
};

/** Drop website-only sentences (e.g. "…focus of this case study.") from project blurbs. */
const cvText = (text: string) =>
  text
    .split(/(?<=\.)\s+/)
    .filter((s) => !/case study/i.test(s))
    .join(" ");

const short = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

function Heading({ children }: { children: ReactNode }) {
  return <h2 className="cv-h2">{children}</h2>;
}

export default function CvPrintPage() {
  return (
    <div className="cv-screen">
      <article className="cv" aria-label={`CV of ${site.name}`}>
        <header className="cv-head">
          <div>
            <h1 className="cv-name">
              {site.name}
              <span className="cv-dot">.</span>
            </h1>
            <p className="cv-title">{site.title}</p>
          </div>
          <ul className="cv-contact">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.phoneHref}>{site.phone}</a>
            </li>
            <li>Qatar · {site.origin.replace("Originally from ", "from ")}</li>
            <li>
              <a href={site.portfolioUrl}>{short(site.portfolioUrl)}</a>
            </li>
          </ul>
        </header>

        <p className="cv-summary">{profileSummary}</p>

        <div className="cv-grid">
          <div className="cv-main">
            <section>
              <Heading>Experience</Heading>
              {experience.map((job) => (
                <div key={job.company} className="cv-job">
                  <div className="cv-row">
                    <h3 className="cv-h3">
                      {job.role} <span className="cv-at">· {job.company}</span>
                    </h3>
                    <span className="cv-date">{job.period}</span>
                  </div>
                  {job.meta && <p className="cv-meta">{job.meta}</p>}
                  <ul className="cv-bullets">
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section>
              <Heading>Selected projects</Heading>
              {projects.map((p) => (
                <div key={p.slug} className="cv-project">
                  <div className="cv-row">
                    <h3 className="cv-h3">{p.title}</h3>
                    <span className="cv-date">{kindLabel[p.kind]}</span>
                  </div>
                  <p className="cv-meta">
                    {p.category} · {p.role}
                  </p>
                  <p className="cv-desc">{cvText(p.description)}</p>
                  {p.links[0] && (
                    <p className="cv-link">
                      <a href={p.links[0].href}>{short(p.links[0].href)}</a>
                    </p>
                  )}
                </div>
              ))}
            </section>
          </div>

          <aside className="cv-side">
            <section>
              <Heading>Skills</Heading>
              <ul className="cv-list">
                {areasOfWork.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </section>

            <section>
              <Heading>Tools</Heading>
              {toolGroups.map((g) => (
                <div key={g.label} className="cv-tools">
                  <h3 className="cv-h4">{g.label}</h3>
                  <p>{g.items.join(" · ")}</p>
                </div>
              ))}
            </section>

            <section>
              <Heading>Education</Heading>
              {education.map((e) => (
                <div key={e.degree}>
                  <h3 className="cv-h4 cv-strong">{e.degree}</h3>
                  <p>{e.institution}</p>
                </div>
              ))}
            </section>

            <section>
              <Heading>Languages</Heading>
              <ul className="cv-list">
                {languages.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </section>

            <section>
              <Heading>Links</Heading>
              <ul className="cv-list cv-links">
                {socials.map((s) => (
                  <li key={s.label}>
                    <span className="cv-h4">{s.label}</span>
                    <a href={s.url}>{short(s.url ?? "")}</a>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </article>
    </div>
  );
}
