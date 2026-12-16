import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import Marquee from "./Marquee.vue";

describe("Marquee", () => {
  it("renders the slot twice and hides the copy from assistive tech", () => {
    const wrapper = mount(Marquee, { slots: { default: "hello" } });
    const tracks = wrapper.findAll('[data-slot="marquee-track"]');
    expect(tracks).toHaveLength(2);
    expect(tracks[0]!.attributes("aria-hidden")).toBeUndefined();
    expect(tracks[1]!.attributes("aria-hidden")).toBe("true");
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
