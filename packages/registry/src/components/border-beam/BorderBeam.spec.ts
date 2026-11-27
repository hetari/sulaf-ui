import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import BorderBeam from "./BorderBeam.vue";
import {
  buildBorderBeamGradient,
  isBorderBeamThemeColors,
  resolveBorderBeamStopsForScheme,
} from "./useBorderBeam";

describe("buildBorderBeamGradient", () => {
  it("builds a single-color comet stop", () => {
    expect(buildBorderBeamGradient("#38bdf8", 10)).toContain("transparent, #38bdf8 10%");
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

  it("detects theme color objects", () => {
    expect(isBorderBeamThemeColors({ light: "#fff", dark: "#000" })).toBe(true);
    expect(isBorderBeamThemeColors(["#fff", "#000"])).toBe(false);
    expect(isBorderBeamThemeColors("#38bdf8")).toBe(false);
  });

  it("resolves scheme stops with fallback across themes", () => {
    expect(resolveBorderBeamStopsForScheme({ dark: "#111" }, "light", "#fallback")).toBe("#111");
    expect(resolveBorderBeamStopsForScheme({ light: "#eee" }, "dark", "#fallback")).toBe("#eee");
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
    expect(gradient).not.toMatch(/#22d3ee, #f87171/);
  });
});

describe("BorderBeam", () => {
  it("renders the beam ring with data-slot", () => {
    const wrapper = mount(BorderBeam, {
      slots: { default: "<span>child</span>" },
    });
    expect(wrapper.find('[data-slot="border-beam-ring"]').exists()).toBe(true);
    expect(wrapper.find('[data-slot="border-beam"]').exists()).toBe(true);
  });

  it("keeps the ring visible when reveal prop is omitted (always-on)", () => {
    const wrapper = mount(BorderBeam, {
      props: {
        thickness: 2,
        speed: 6,
        colorMode: "spectrum",
        color: ["#3b82f6", "#ef4444", "#2dd4bf", "#22d3ee", "#a78bfa", "#3b82f6"],
      },
      slots: { default: "<span>child</span>" },
    });
    const ring = wrapper.find('[data-slot="border-beam-ring"]');
    expect(ring.classes().join(" ")).not.toMatch(/\bopacity-0\b/);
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
    expect(ring.classes()).toContain("border-beam-ring--theme");
    expect(ring.attributes("style")).toContain("--border-beam-ring-bg");
    expect(ring.attributes("style")).toContain("--border-beam-ring-bg-dark");
    expect(ring.attributes("style")).not.toMatch(/background:/);
  });

  it("hides the ring when reveal is explicitly false", () => {
    const wrapper = mount(BorderBeam, {
      props: { reveal: false },
      slots: { default: "<span>child</span>" },
    });
    const ring = wrapper.find('[data-slot="border-beam-ring"]');
    expect(ring.classes().join(" ")).toMatch(/\bopacity-0\b/);
  });
});
