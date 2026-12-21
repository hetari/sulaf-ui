import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { mount } from "@vue/test-utils";
import { normalizeColor } from "reka-ui";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, h, nextTick } from "vue";

import BorderBeam from "./BorderBeam.vue";
import { buildBorderBeamGradient, isBorderBeamThemeColors } from "./useBorderBeam";

describe("buildBorderBeamGradient", () => {
  it("builds a single-color comet stop", () => {
    expect(buildBorderBeamGradient("#38bdf8", 10)).toContain("transparent, #38bdf8 10%");
  });

  it("passes CSS color strings through unchanged", () => {
    expect(buildBorderBeamGradient("rgb(0 0 0 / 30%)", 10)).toContain("rgb(0 0 0 / 30%) 10%");
  });

  it("paints a Reka Color object as a CSS color", () => {
    expect(buildBorderBeamGradient(normalizeColor("#38bdf8"), 10)).toContain("#38bdf8");
    expect(isBorderBeamThemeColors(normalizeColor("#38bdf8"))).toBe(false);
  });

  it("builds a closed spectrum gradient for three or more colors", () => {
    const gradient = buildBorderBeamGradient(["#f87171", "#4ade80", "#60a5fa"], 10, "spectrum");
    expect(gradient).toContain("#f87171");
    expect(gradient).toContain("#f87171)");
  });

  it("builds a dual comet for two colors", () => {
    const gradient = buildBorderBeamGradient(["#22d3ee", "#e879f9"], 12);
    expect(gradient).toContain("#22d3ee 12%");
    expect(gradient).toContain("#e879f9 18%");
  });

  it("treats a short list as one color, and an empty list as the default", () => {
    expect(buildBorderBeamGradient(["#38bdf8"], 10)).toBe(buildBorderBeamGradient("#38bdf8", 10));
    expect(buildBorderBeamGradient([], 10)).toBe(buildBorderBeamGradient("#41b883", 10));
  });

  it("detects theme color objects", () => {
    expect(isBorderBeamThemeColors({ light: "#fff", dark: "#000" })).toBe(true);
    expect(isBorderBeamThemeColors(["#fff", "#000"])).toBe(false);
    expect(isBorderBeamThemeColors("#38bdf8")).toBe(false);
  });

  it("builds a multi-stop comet when colorMode is comet and length is 3+", () => {
    const gradient = buildBorderBeamGradient(
      ["#f87171", "#fbbf24", "#4ade80", "#22d3ee"],
      10,
      "comet",
    );
    expect(gradient).toContain("transparent");
    expect(gradient).toContain("#f87171 10%");
    expect(gradient).toContain("#fbbf24");
    expect(gradient).toContain("#4ade80");
    expect(gradient).toContain("#22d3ee");
    expect(gradient).not.toContain("#22d3ee, #f87171");
  });
});

describe("BorderBeam", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("renders the beam ring with data-slot", () => {
    const wrapper = mount(BorderBeam, {
      slots: { default: "<span>child</span>" },
    });
    expect(wrapper.find('[data-slot="border-beam-ring"]').exists()).toBe(true);
    expect(wrapper.find('[data-slot="border-beam"]').exists()).toBe(true);
  });

  it("keeps the ring visible in always-on mode", () => {
    const wrapper = mount(BorderBeam, {
      props: {
        thickness: 2,
        duration: 6,
        colorMode: "spectrum",
        color: ["#3b82f6", "#ef4444", "#2dd4bf", "#22d3ee", "#a78bfa", "#3b82f6"],
      },
      slots: { default: "<span>child</span>" },
    });
    expect(wrapper.attributes("data-reveal-on")).toBeUndefined();
  });

  it("sets theme gradient variables when color is a theme object", () => {
    const wrapper = mount(BorderBeam, {
      props: {
        colorMode: "spectrum",
        color: {
          light: ["#3b82f6", "#ef4444"],
          dark: ["#60a5fa", "#c084fc"],
        },
      },
      slots: { default: "<span>child</span>" },
    });
    const ring = wrapper.find('[data-slot="border-beam-ring"]');
    expect(ring.attributes("data-theme-colors")).toBeDefined();
    expect(ring.attributes("style")).toContain("--border-beam-ring-bg");
    expect(ring.attributes("style")).toContain("--border-beam-ring-bg-dark");
    expect(ring.attributes("style") ?? "").not.toContain("background:");
  });

  it("reuses one theme palette when the other is missing", () => {
    const wrapper = mount(BorderBeam, { props: { color: { dark: "#111111" } } });
    const ring = wrapper.find<HTMLElement>('[data-slot="border-beam-ring"]').element;
    expect(ring.style.getPropertyValue("--border-beam-ring-bg")).toContain("#111111");
    expect(ring.style.getPropertyValue("--border-beam-ring-bg-dark")).toContain("#111111");
  });

  it("sets the duration, and pauses at zero", () => {
    const running = mount(BorderBeam, { props: { duration: 8 } });
    expect(running.attributes("data-paused")).toBeUndefined();
    expect(running.attributes("style")).toContain("--border-beam-duration: 8s");

    const paused = mount(BorderBeam, { props: { duration: 0 } });
    expect(paused.attributes("data-paused")).toBeDefined();
    expect(paused.attributes("style")).not.toContain("--border-beam-duration");
  });

  it("stops the turn while it is off screen", async () => {
    let notify: IntersectionObserverCallback | undefined;
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: IntersectionObserverCallback) {
          notify = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    const report = async (time: number, isIntersecting: boolean) => {
      notify?.([{ time, isIntersecting } as IntersectionObserverEntry], {} as IntersectionObserver);
      await nextTick();
    };

    const wrapper = mount(BorderBeam);
    await nextTick();
    expect(wrapper.attributes("data-offscreen")).toBeUndefined();

    await report(1, false);
    expect(wrapper.attributes("data-offscreen")).toBeDefined();

    await report(2, true);
    expect(wrapper.attributes("data-offscreen")).toBeUndefined();
  });

  it("renders as another element or component, with the ring inside", () => {
    const tag = mount(BorderBeam, { props: { as: "section" } });
    expect(tag.element.tagName).toBe("SECTION");

    const Card = defineComponent({
      setup:
        (_, { slots }) =>
        () =>
          h("article", { "data-slot": "card" }, slots.default?.()),
    });
    const component = mount(BorderBeam, { props: { as: Card }, slots: { default: "child" } });
    expect(component.element.tagName).toBe("ARTICLE");
    // The CSS selects the root by this attribute, so it must win over the component's own.
    expect(component.attributes("data-slot")).toBe("border-beam");
    expect(
      component.element.querySelector(':scope > [data-slot="border-beam-ring"]'),
    ).not.toBeNull();
  });

  it("sets data-reveal-on for hover and press modes", () => {
    const hover = mount(BorderBeam, {
      props: { revealOn: "hover" },
      slots: { default: "<span>child</span>" },
    });
    expect(hover.attributes("data-reveal-on")).toBe("hover");

    const press = mount(BorderBeam, {
      props: { revealOn: "press" },
      slots: { default: "<span>child</span>" },
    });
    expect(press.attributes("data-reveal-on")).toBe("press");
  });

  it("stops all motion with disableAnimation", () => {
    const wrapper = mount(BorderBeam, { props: { disableAnimation: true, revealOn: "hover" } });
    expect(wrapper.attributes("data-animate")).toBeUndefined();
    expect(wrapper.attributes("data-reveal-on")).toBe("hover");
  });

  it("follows reduced motion when disableAnimation is false", () => {
    const wrapper = mount(BorderBeam, { props: { disableAnimation: false } });
    expect(wrapper.attributes("data-animate")).toBeDefined();

    // jsdom applies no media queries, so check that all motion is gated in the stylesheet.
    const css = readFileSync(resolve(import.meta.dirname, "border-beam.css"), "utf8");
    const outside = css.slice(0, css.indexOf("@media (prefers-reduced-motion: no-preference)"));
    expect(outside.includes("animation:") || outside.includes("transition:")).toBe(false);
    const reduced = css.slice(css.indexOf("@media (prefers-reduced-motion: reduce)"));
    expect(reduced).toContain("display: none");
  });
});
