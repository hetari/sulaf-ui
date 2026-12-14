import { readFileSync } from "node:fs";

import { resolve } from "pathe";
import { describe, expect, it } from "vitest";

import { cssSourceToRegistryCss } from "./css-to-registry";

const borderBeamCss = readFileSync(
  resolve(import.meta.dirname, "../src/reka/components/border-beam/border-beam.css"),
  "utf8",
);

describe("cssSourceToRegistryCss", () => {
  it("maps border-beam.css to shadcn registry css shape", () => {
    const css = cssSourceToRegistryCss(borderBeamCss);

    expect(css["@property --border-beam-angle"]).toMatchObject({
      syntax: '"<angle>"',
      "initial-value": "0deg",
      inherits: "false",
    });

    expect(css["@keyframes border-beam"]).toEqual({
      to: { "--border-beam-angle": "360deg" },
    });

    expect(css['[data-slot="border-beam-ring"]']).toMatchObject({
      "border-radius": "inherit",
    });

    expect(css["@media (prefers-reduced-motion: reduce)"]).toMatchObject({
      '[data-slot="border-beam-ring"]': { display: "none !important" },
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
