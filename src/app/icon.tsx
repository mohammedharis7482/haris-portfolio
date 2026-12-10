import { ImageResponse } from "next/og";
import { iconFonts, monogram } from "@/lib/og-monogram";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(monogram(34, true), { ...size, fonts: iconFonts });
}
