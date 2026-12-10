import { ImageResponse } from "next/og";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { site } from "@/data/site";
import { getProject, kindLabel, projects } from "@/data/projects";

export const alt = `Case study by ${site.name}, ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

const anton = await readFile(join(process.cwd(), "assets/Anton-Regular.ttf"));

const INK = "#121212";
const PAPER = "#f3f1ec";
const MUTED = "#5f5d58";
const ACCENT = "#d4400c";

/**
 * Small pre-resized copy in assets/og-covers/<slug>.jpg keeps builds fast;
 * falls back to the full cover in /public. (Regenerate the copy when a cover changes.)
 */
async function coverDataUrl(slug: string, coverSrc?: string) {
  const small = join(process.cwd(), "assets/og-covers", `${slug}.jpg`);
  const path = existsSync(small) ? small : coverSrc ? join(process.cwd(), "public", coverSrc) : null;
  if (!path) return null;
  const ext = extname(path).toLowerCase();
  const mime = ext === ".png" ? "image/png" : "image/jpeg";
  return `data:${mime};base64,${await readFile(path, "base64")}`;
}

/** Per-project share card: title and meta on paper, the project's cover on the right. */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  const cover = await coverDataUrl(slug, project.cover?.src);
  // Fit the longest word into the 464px text column (Anton caps ≈ 0.52em each),
  // and step down for long, multi-line titles.
  const longestWord = Math.max(...project.title.split(/\s+/).map((w) => w.length));
  const titleSize = Math.floor(Math.min(92, 464 / (0.52 * longestWord), project.title.length > 18 ? 76 : 92));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: PAPER, color: INK, fontFamily: "Anton" }}>
        <div
          style={{
            width: 560,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "56px 32px 52px 64px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 20, letterSpacing: 3 }}>
            <div style={{ width: 12, height: 12, borderRadius: 12, background: ACCENT }} />
            {`CASE STUDY · ${kindLabel[project.kind].toUpperCase()}`}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", fontSize: titleSize, lineHeight: 0.95, textTransform: "uppercase" }}>
              {project.title}
            </div>
            <div style={{ marginTop: 22, fontSize: 24, color: MUTED, lineHeight: 1.25 }}>
              {`${project.category} · ${project.role}`}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22 }}>
            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: 34,
                background: ACCENT,
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
              }}
            >
              MH
            </div>
            {`${site.name.toUpperCase()} · ${site.portfolioUrl.replace(/^https?:\/\//, "")}`}
          </div>
        </div>
        <div
          style={{
            flex: 1,
            margin: "36px 36px 36px 0",
            borderRadius: 32,
            overflow: "hidden",
            display: "flex",
            background: ACCENT,
          }}
        >
          {cover && (
            <img
              src={cover}
              alt=""
              width={604}
              height={558}
              style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: project.cover?.focus ?? "center" }}
            />
          )}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anton", data: anton, style: "normal", weight: 400 }] },
  );
}
