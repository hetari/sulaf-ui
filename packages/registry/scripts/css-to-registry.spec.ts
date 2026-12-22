import { readFileSync } from "node:fs";

import { resolve } from "pathe";
import { describe, expect, it } from "vitest";

import { cssSourceToRegistryCss } from "./css-to-registry";

const shineBorderCss = readFileSync(
  resolve(import.meta.dirname, "../src/reka/components/shine-border/shine-border.css"),
  "utf8",
);

describe("cssSourceToRegistryCss", () => {
  it("maps shine-border.css to shadcn registry css shape", () => {
    const css = cssSourceToRegistryCss(shineBorderCss);

    expect(css["@keyframes shine-border"]).toEqual({
      "50%": { "background-position": "100% 100%" },
    });

    expect(css['[data-slot="shine-border"]']).toMatchObject({
      "background-size": "300% 300%",
    });

    expect(css["@media (prefers-reduced-motion: no-preference)"]).toMatchObject({
      '[data-slot="shine-border"][data-animate]': {
        animation: "shine-border var(--shine-border-duration) linear infinite",
      },
    });
  });

  it("maps @property and important declarations", () => {
    expect(
      cssSourceToRegistryCss(
        '@property --angle { syntax: "<angle>"; inherits: true; initial-value: 0deg; } .ring { display: none !important; }',
      ),
    ).toEqual({
      "@property --angle": { syntax: '"<angle>"', inherits: "true", "initial-value": "0deg" },
      ".ring": { display: "none !important" },
    });
  });
});

it("keeps declarations written directly inside an at-rule", () => {
  expect(
    cssSourceToRegistryCss("@utility tab-4 { tab-size: 4; &::before { color: red } }"),
  ).toEqual({
    "@utility tab-4": { "tab-size": "4", "&::before": { color: "red" } },
  });
});
