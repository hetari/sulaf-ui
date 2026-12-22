import { type VueWrapper, mount } from "@vue/test-utils";
import { motion } from "motion-v";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, nextTick } from "vue";
import { renderToString } from "vue/server-renderer";

import BorderBeam from "./BorderBeam.vue";

/** What the light is told to do, since jsdom runs no offset path. */
function motionProps(wrapper: VueWrapper) {
  return wrapper.findComponent(motion.div).props();
}

afterEach(() => vi.unstubAllGlobals());

describe("BorderBeam", () => {
  it("is hidden from screen readers, with the width of the border", () => {
    const wrapper = mount(BorderBeam, { props: { borderWidth: 3 } });
    expect(wrapper.attributes("aria-hidden")).toBe("true");
    expect(wrapper.attributes("style")).toContain("--border-beam-width: 3px");
  });

  it("lets the pointer through to what it covers", () => {
    expect(mount(BorderBeam).classes()).toContain("pointer-events-none");
  });

  it("sizes and colors the light, and takes class and style", () => {
    const wrapper = mount(BorderBeam, {
      props: { size: 80, colorFrom: "#111111", class: "rounded-full", style: { opacity: "0.5" } },
    });
    const light = wrapper.get('[data-slot="border-beam-light"]');
    const style = light.attributes("style");

    expect(style).toContain("width: 80px");
    expect(style).toContain("--color-from: #111111");
    expect(style).toContain("opacity: 0.5");
    expect(light.classes()).toContain("rounded-full");
    expect(light.classes()).toContain("motion-reduce:hidden");
  });

  it("starts a new light when the timing changes", async () => {
    const wrapper = mount(BorderBeam);
    const light = () => wrapper.get('[data-slot="border-beam-light"]').element;
    const first = light();

    await wrapper.setProps({ duration: 2 });
    expect(light()).not.toBe(first);
  });

  it.each([
    { name: "forwards", reverse: false, frames: ["20%", "120%"] },
    { name: "reversed", reverse: true, frames: ["80%", "-20%"] },
  ])("loops $name from initialOffset", ({ reverse, frames }) => {
    const props = motionProps(
      mount(BorderBeam, { props: { reverse, initialOffset: 20, delay: 3 } }),
    );

    expect(props.initial).toEqual({ offsetDistance: "20%" });
    expect(props.animate).toEqual({ offsetDistance: frames });
    expect(props.transition).toMatchObject({ repeat: Infinity, duration: 6, delay: -3 });
  });

  it("stands at initialOffset with disableAnimation", () => {
    const props = motionProps(
      mount(BorderBeam, { props: { disableAnimation: true, reverse: true, initialOffset: 20 } }),
    );

    expect(props.animate).toEqual({ offsetDistance: "20%" });
    expect(props.transition).toEqual({ duration: 0 });
  });

  it("runs no loop for reduced motion", async () => {
    // jsdom applies no media queries, so answer the query here.
    vi.stubGlobal("matchMedia", (media: string) => ({
      matches: media.includes("prefers-reduced-motion"),
      media,
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
    const wrapper = mount(BorderBeam, { props: { initialOffset: 20 } });
    await nextTick();

    expect(motionProps(wrapper).animate).toEqual({ offsetDistance: "20%" });
    expect(motionProps(wrapper).transition).toEqual({ duration: 0 });
  });

  it("renders on the server", async () => {
    const html = await renderToString(createSSRApp(BorderBeam));

    expect(html).toContain('data-slot="border-beam-light"');
  });
});
