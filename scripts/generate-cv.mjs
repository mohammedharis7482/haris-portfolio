/**
 * Renders /resume/print to public/cv/Mohammed-Haris-CV.pdf (A4).
 *
 *   npm run build && npm run start   # in one terminal
 *   npm run cv                       # in another (or: npm run cv -- http://host:port)
 *
 * Uses your installed Google Chrome via playwright-core (no browser download).
 */
import { chromium } from "playwright-core";
import { statSync } from "node:fs";

const base = (process.argv[2] || "http://localhost:3000").replace(/\/$/, "");
const out = "public/cv/Mohammed-Haris-CV.pdf";

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage();
  const res = await page.goto(`${base}/resume/print`, { waitUntil: "networkidle" });
  if (!res?.ok()) throw new Error(`GET ${base}/resume/print -> ${res?.status()}`);
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print", colorScheme: "light" });
  await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
  console.log(`Wrote ${out} (${Math.round(statSync(out).size / 1024)} KB)`);
} finally {
  await browser.close();
}
