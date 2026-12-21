import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import { SignaturePad } from ".";
import { toPath, toSvg } from "./image";

const stroke = async (wrapper: ReturnType<typeof mount>) => {
  const svg = wrapper.find("svg");
  const at = { pointerId: 1, button: 0, pressure: 0.5 };
  await svg.trigger("pointerdown", { ...at, clientX: 10, clientY: 10 });
  await svg.trigger("pointermove", { ...at, clientX: 60, clientY: 40 });
  await svg.trigger("pointerup", { ...at, clientX: 60, clientY: 40 });
};

describe("SignaturePad", () => {
  it("adds one SVG path for each stroke", async () => {
    const wrapper = mount(SignaturePad, { props: { format: "svg" } });
    await stroke(wrapper);
    expect(wrapper.findAll("path")).toHaveLength(1);
    expect(wrapper.emitted("drawStart")).toHaveLength(1);
    expect(String(wrapper.emitted("drawEnd")?.[0])).toContain("data:image/svg+xml");
  });

  it("clears the drawing", async () => {
    const wrapper = mount(SignaturePad, { props: { defaultValue: ["M0 0 Z"] } });
    await wrapper.find("[data-slot=signature-pad-clear]").trigger("click");
    expect(wrapper.findAll("path")).toHaveLength(0);
  });

  it("does not draw when read only", async () => {
    const wrapper = mount(SignaturePad, { props: { readonly: true } });
    await stroke(wrapper);
    expect(wrapper.findAll("path")).toHaveLength(0);
  });
});

describe("image", () => {
  it("closes the outline of a stroke", () => {
    expect(
      toPath([
        [0, 0],
        [2, 2],
      ]),
    ).toBe("M0 0 Q0 0 1 1 2 2 1 1 Z");
  });

  it("escapes colors in the SVG", () => {
    const svg = toSvg(["M0 0 Z"], { width: 1, height: 1, color: '"><script>' });
    expect(svg).not.toContain("<script>");
  });
});
