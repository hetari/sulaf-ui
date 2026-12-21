import { readFileSync } from "node:fs";

import { mount } from "@vue/test-utils";
import { resolve } from "pathe";
import { afterEach, describe, expect, it, vi } from "vitest";
import { nextTick } from "vue";

import Marquee from "./Marquee.vue";

const css = readFileSync(resolve(import.meta.dirname, "marquee.css"), "utf8");

/** jsdom has no Web Animations API. Gives every element one loop. */
function stubLoop() {
  const loop = { playbackRate: 1 };
  Object.defineProperty(Element.prototype, "getAnimations", {
    configurable: true,
    value: () => [loop],
  });
  return loop;
}

afterEach(() => {
  Reflect.deleteProperty(Element.prototype, "getAnimations");
});

describe("Marquee", () => {
  it("renders the slot twice and hides the copy from assistive tech", () => {
    const wrapper = mount(Marquee, { slots: { default: "hello" } });
    const tracks = wrapper.findAll('[data-slot="marquee-track"]');
    expect(tracks).toHaveLength(2);
    expect(tracks[0]!.attributes("aria-hidden")).toBeUndefined();
    expect(tracks[1]!.attributes("aria-hidden")).toBe("true");
  });

  it("turns the loop off with disableAnimation", () => {
    const wrapper = mount(Marquee, { props: { disableAnimation: true } });
    expect(wrapper.attributes("data-disable-animation")).toBeDefined();
    expect(css).toContain(
      `[data-disable-animation] > [data-slot="marquee-track"] {\n  animation: none;`,
    );
  });

  it("stops for reduced motion when disableAnimation is false", () => {
    const wrapper = mount(Marquee, { props: { disableAnimation: false } });
    expect(wrapper.attributes("data-disable-animation")).toBeUndefined();
    // jsdom does not apply media queries, so check the shipped rule.
    expect(css).toContain(
      `(prefers-reduced-motion: reduce) {\n  [data-slot="marquee-track"] {\n    animation: none;`,
    );
  });

  it("slows to a stop on hover, then picks up speed again", async () => {
    const loop = stubLoop();
    const wrapper = mount(Marquee, { props: { pauseOnHover: true } });
    // The hover listeners attach one tick after mount.
    await nextTick();

    await wrapper.trigger("mouseenter");
    expect(wrapper.attributes("data-slowing")).toBeDefined();
    await vi.waitFor(() => expect(loop.playbackRate).toBe(0), { timeout: 2000 });
    expect(wrapper.attributes("data-slowing")).toBeUndefined();

    await wrapper.trigger("mouseleave");
    await vi.waitFor(() => expect(loop.playbackRate).toBe(1), { timeout: 2000 });
    wrapper.unmount();
  });

  it("is stopped from the start when paused", () => {
    const wrapper = mount(Marquee, { props: { paused: true } });
    expect(wrapper.attributes("data-paused")).toBeDefined();
    expect(wrapper.attributes("data-slowing")).toBeUndefined();
  });

  it("sets state attributes", () => {
    const wrapper = mount(Marquee, {
      props: { orientation: "vertical", reverse: true, paused: true },
    });
    expect(wrapper.attributes("data-orientation")).toBe("vertical");
    expect(wrapper.attributes("data-reverse")).toBeDefined();
    expect(wrapper.attributes("data-paused")).toBeDefined();
  });
});
