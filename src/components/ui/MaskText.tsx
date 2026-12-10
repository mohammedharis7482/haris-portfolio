import { Children, Fragment, isValidElement, type ReactElement, type ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Splits `<>Line one<br />Line two</>` into lines (non-fragments are one line). */
export function splitLines(node: ReactNode): ReactNode[][] {
  const parts =
    isValidElement(node) && node.type === Fragment
      ? Children.toArray((node as ReactElement<{ children?: ReactNode }>).props.children)
      : [node];
  const lines: ReactNode[][] = [[]];
  for (const part of parts) {
    if (isValidElement(part) && part.type === "br") lines.push([]);
    else lines[lines.length - 1].push(part);
  }
  return lines.filter((l) => l.length);
}

/** Below-the-fold masked reveal: each line slides up in turn when scrolled into view. */
export function MaskText({ children, delay = 0, stagger = 0.08 }: { children: ReactNode; delay?: number; stagger?: number }) {
  const lines = splitLines(children);
  return (
    <>
      {lines.map((line, i) => (
        <Reveal key={i} as="span" variant="mask" delay={delay + i * stagger} className="block">
          <span className="mask-line">
            <span>{line}</span>
          </span>
        </Reveal>
      ))}
    </>
  );
}

/** Above-the-fold version: pure CSS, plays on load (no JS needed to show text). */
export function MaskTextOnLoad({ children, delay = 0, stagger = 0.08 }: { children: ReactNode; delay?: number; stagger?: number }) {
  return (
    <>
      {splitLines(children).map((line, i) => (
        <span key={i} className="mask-line">
          <span className="mask-in" style={{ animationDelay: `${delay + i * stagger}s` }}>
            {line}
          </span>
        </span>
      ))}
    </>
  );
}
