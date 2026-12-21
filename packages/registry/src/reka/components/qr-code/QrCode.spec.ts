import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import { QrCode, QrCodeSvg } from ".";
import type { QrCodeProps } from ".";
import { buildRings, logoArea } from "./useQrCode";

const render = (props: QrCodeProps) =>
  mount({
    components: { QrCode, QrCodeSvg },
    setup: () => ({ props }),
    template: `<QrCode v-bind="props"><QrCodeSvg /></QrCode>`,
  });

describe("QrCode", () => {
  it("draws dots and three corner squares by default", () => {
    const wrapper = render({ value: "https://example.com" });
    expect(wrapper.attributes("data-shape")).toBe("dots");
    expect(wrapper.find('[data-qr-part="ring"][d*="a.42"]').exists()).toBe(true);
    expect(wrapper.findAll('[data-qr-part="eye"]')).toHaveLength(3);
  });

  it("drops all motion with disableAnimation", () => {
    const wrapper = render({ value: "sulaf", disableAnimation: true });
    expect(wrapper.find("svg").attributes("data-animate")).toBeUndefined();
  });

  it("blooms from the middle of the modules, and only fades with reduced motion", () => {
    const wrapper = render({ value: "sulaf", margin: 4 });
    expect(wrapper.find("svg").attributes("data-animate")).toBe("");
    expect(wrapper.find("svg").attributes("style")).toContain("--qr-code-center: 10.5px");

    const css = readFileSync(resolve(import.meta.dirname, "qr-code.css"), "utf8");
    const reduced = css.split("(prefers-reduced-motion: reduce)")[1];
    expect(reduced).toContain("qr-code-fade");
    expect(reduced).not.toContain("qr-code-bloom");
  });

  it("clears the logo square on the module grid", () => {
    const full = { size: 21, get: () => 1 };
    const { start, width } = logoArea(21, 0.3);
    expect((21 - width) % 2).toBe(0);
    expect(buildRings(full, "square", 0.3).join("")).not.toContain(`M${start} ${start}h`);
  });

  it("emits an error for a value that is too long", () => {
    const wrapper = mount(QrCode, { props: { value: "a".repeat(8000) } });
    expect(wrapper.emitted("error")).toHaveLength(1);
  });
});
