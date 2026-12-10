import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Assets don't depend on the request: read once at module scope.
const anton = await readFile(join(process.cwd(), "assets/Anton-Regular.ttf"));
const portrait = `data:image/png;base64,${await readFile(join(process.cwd(), "assets/og-portrait.png"), "base64")}`;

const INK = "#121212";
const PAPER = "#f3f1ec";
const ACCENT = "#d4400c";

/** Share card: name in the display face on paper, portrait on the accent panel. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: PAPER, color: INK }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 24px 64px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 22, letterSpacing: 4 }}>
            <div style={{ width: 14, height: 14, borderRadius: 14, background: ACCENT }} />
            BASED IN QATAR · OPEN TO OPPORTUNITIES
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Anton", lineHeight: 0.9 }}>
            <div style={{ fontSize: 124 }}>MOHAMMED</div>
            <div style={{ display: "flex", fontSize: 124 }}>
              HARIS<span style={{ color: ACCENT }}>.</span>
            </div>
          </div>
          <div style={{ fontSize: 30, color: "#5f5d58" }}>{site.title}</div>
        </div>
        <div
          style={{
            width: 440,
            margin: 40,
            borderRadius: 36,
            background: ACCENT,
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <img src={portrait} alt="" width={480} height={527} style={{ marginBottom: -20 }} />
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anton", data: anton, style: "normal", weight: 400 }] },
  );
}
