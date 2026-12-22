import { readFileSync } from "node:fs";

import { mount } from "@vue/test-utils";
import { resolve } from "pathe";
import { describe, expect, it } from "vitest";
import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";

import ShineBorder from "./ShineBorder.vue";
import type { ShineBorderProps } from "./types";

/** The server markup keeps the gradient as written: jsdom may drop it from the style. */
function render(props: ShineBorderProps = {}) {
  return renderToString(createSSRApp(ShineBorder, { ...props }));
}

/** The shine between the clear stops of the gradient. */
function gradient(colors: string) {
  return `radial-gradient(transparent, transparent, ${colors}, transparent, transparent)`;
}

describe("ShineBorder", () => {
  it("is hidden from screen readers, with its width and duration", () => {
    const wrapper = mount(ShineBorder, { props: { borderWidth: 2, duration: 8 } });
    const style = wrapper.attributes("style");

    expect(wrapper.attributes("aria-hidden")).toBe("true");
    expect(style).toContain("padding: 2px");
    expect(style).toContain("--shine-border-duration: 8s");
  });

  it("stops with disableAnimation", () => {
    expect(mount(ShineBorder).attributes("data-animate")).toBeDefined();
    const still = mount(ShineBorder, { props: { disableAnimation: true } });
    expect(still.attributes("data-animate")).toBeUndefined();
  });

  it("renders on the server, in the foreground color by default", async () => {
    const html = await render();

    expect(html).toContain('data-slot="shine-border"');
    expect(html).toContain(gradient("var(--foreground)"));
  });

  it.each<{ name: string; shineColor: string | string[]; colors: string }>([
    { name: "one color", shineColor: "#111111", colors: "#111111" },
    { name: "a list of colors", shineColor: ["#111111", "#222222"], colors: "#111111, #222222" },
    { name: "an empty list", shineColor: [], colors: "transparent" },
  ])("paints $name", async ({ shineColor, colors }) => {
    expect(await render({ shineColor })).toContain(gradient(colors));
  });

  it("moves only when reduced motion is not asked for", () => {
    // jsdom applies no media queries, so read the stylesheet.
    const css = readFileSync(resolve(import.meta.dirname, "shine-border.css"), "utf8");
    const [always, allowed] = css.split("@media (prefers-reduced-motion: no-preference)");

    expect(always).not.toContain("animation:");
    expect(allowed).toContain('[data-slot="shine-border"][data-animate]');
    expect(allowed).toContain("animation: shine-border");
  });
});
