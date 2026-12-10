"use client";

/**
 * Sets data-theme on <html> before first paint, from the saved choice or the
 * OS preference, so there is no light/dark flash. See Next's
 * "Preventing flash before hydration" guide for why the type switches.
 */
export const THEME_KEY = "theme";

const script = `(function(){var d=document.documentElement;d.classList.add("js");setTimeout(function(){if(!("hydrated" in d.dataset))d.classList.remove("js")},4000);try{var t=localStorage.getItem("${THEME_KEY}");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: script }}
    />
  );
}
