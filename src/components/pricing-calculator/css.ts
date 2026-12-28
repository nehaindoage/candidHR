import type { CSSProperties } from "react";

export const css = (text = ""): CSSProperties =>
  Object.fromEntries(
    text
      .split(";")
      .filter((d) => d.includes(":"))
      .map((d) => {
        const i = d.indexOf(":");
        return [
          d
            .slice(0, i)
            .trim()
            .replace(/-(\w)/g, (_, c) => c.toUpperCase()),
          d.slice(i + 1).trim(),
        ];
      }),
  );
