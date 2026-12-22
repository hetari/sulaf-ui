import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { type ComponentPublicInstance, createSSRApp, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";

import AnimatedBeam from "./AnimatedBeam.vue";

/** An element with a fixed box, since jsdom has no layout. */
function node(left: number) {
  const element = document.createElement("div");
  element.getBoundingClientRect = () => new DOMRect(left, 0, 40, 40);
  return element;
}

/** jsdom applies no media queries, so answer the reduced motion query here. */
function preferReducedMotion() {
  vi.stubGlobal("matchMedia", (media: string) => ({
    matches: true,
    media,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("AnimatedBeam", () => {
  it("draws nothing before both ends are measured", () => {
    const wrapper = mount(AnimatedBeam);
    expect(wrapper.find("path").exists()).toBe(false);
    expect(wrapper.attributes("aria-hidden")).toBe("true");
  });

  it("joins the centers, with the curvature and the offsets", async () => {
    const wrapper = mount(AnimatedBeam, {
      props: { from: node(0), to: node(200), curvature: 30, endYOffset: 5 },
    });
    await nextTick();

    expect(wrapper.get('[data-slot="animated-beam-line"]').attributes("d")).toBe(
      "M 20,20 Q 120,-10 220,25",
    );
  });

  it("paints the light with its own gradient", async () => {
    const wrapper = mount(AnimatedBeam, {
      props: { from: node(0), to: node(200), disableAnimation: true },
    });
    await nextTick();

    const id = wrapper.get("linearGradient").attributes("id");
    expect(wrapper.get('[data-slot="animated-beam-light"]').attributes("stroke")).toBe(
      `url(#${id})`,
    );
  });

  it("draws nothing while one end is missing", async () => {
    const wrapper = mount(AnimatedBeam, { props: { from: node(0) } });
    await nextTick();

    expect(wrapper.find("path").exists()).toBe(false);
  });

  it("draws nothing on the server", async () => {
    const html = await renderToString(createSSRApp(AnimatedBeam, { from: node(0), to: node(200) }));

    expect(html).toContain('data-slot="animated-beam"');
    expect(html).not.toContain("<path");
  });

  it("measures from its own box, with every offset and a downward bend", async () => {
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockReturnValue(
      new DOMRect(10, 5, 400, 100),
    );
    const wrapper = mount(AnimatedBeam, {
      props: {
        from: node(0),
        to: node(200),
        curvature: -30,
        startXOffset: 1,
        startYOffset: 2,
        endXOffset: -3,
        endYOffset: 5,
      },
    });
    await nextTick();

    expect(wrapper.get('[data-slot="animated-beam-line"]').attributes("d")).toBe(
      "M 11,17 Q 109,47 207,20",
    );
  });

  it("takes a component as an end", async () => {
    const component = { $el: node(0) } as unknown as ComponentPublicInstance;
    const wrapper = mount(AnimatedBeam, { props: { from: component, to: node(200) } });
    await nextTick();

    expect(wrapper.get('[data-slot="animated-beam-line"]').attributes("d")).toBe(
      "M 20,20 Q 120,20 220,20",
    );
  });

  it("colors the line with the muted foreground by default", async () => {
    const wrapper = mount(AnimatedBeam, { props: { from: node(0), to: node(200) } });
    await nextTick();

    expect(wrapper.get('[data-slot="animated-beam-line"]').attributes("stroke")).toBe(
      "var(--muted-foreground)",
    );
  });

  it.each([
    { name: "disableAnimation", reduced: false, reverse: false, x1: "0%", x2: "100%" },
    { name: "disableAnimation, reversed", reduced: false, reverse: true, x1: "100%", x2: "0%" },
    { name: "reduced motion", reduced: true, reverse: false, x1: "0%", x2: "100%" },
    { name: "reduced motion, reversed", reduced: true, reverse: true, x1: "100%", x2: "0%" },
  ])("holds the light over the whole line with $name", async ({ reduced, reverse, x1, x2 }) => {
    if (reduced) preferReducedMotion();
    const wrapper = mount(AnimatedBeam, {
      // Reduced motion must work on its own, so `disableAnimation` stays `false` there.
      props: { reverse, disableAnimation: !reduced },
      attachTo: document.body,
    });
    const gradient = wrapper.get("linearGradient");

    await vi.waitFor(() => {
      expect(gradient.attributes("x1")).toBe(x1);
      expect(gradient.attributes("x2")).toBe(x2);
    });
    wrapper.unmount();
  });

  it("starts a new gradient with the same id when the timing changes", async () => {
    const wrapper = mount(AnimatedBeam, { props: { duration: 5 } });
    const before = wrapper.get("linearGradient").element;

    await wrapper.setProps({ duration: 2 });
    const after = wrapper.get("linearGradient").element;

    expect(after).not.toBe(before);
    expect(after.id).toBe(before.id);
  });
});
