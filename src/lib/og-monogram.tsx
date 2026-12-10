/** Shared by icon.tsx and apple-icon.tsx. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";

const anton = await readFile(join(process.cwd(), "assets/Anton-Regular.ttf"));

/** "MH" monogram on the accent circle, matching the header logo. */
export function monogram(px: number, rounded: boolean) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#ff5a1f",
        color: "#121212",
        borderRadius: rounded ? "50%" : 0,
        fontFamily: "Anton",
        fontSize: px,
        paddingTop: px * 0.06,
      }}
    >
      MH
    </div>
  );
}

export const iconFonts = [{ name: "Anton", data: anton, style: "normal" as const, weight: 400 as const }];
