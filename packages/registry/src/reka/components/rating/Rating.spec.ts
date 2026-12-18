import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";

import { Rating } from ".";

describe("Rating", () => {
  it("renders one named radio for each step", () => {
    const wrapper = mount(Rating, { props: { step: 0.5 } });
    const radios = wrapper.findAll("[role=radio]");
    expect(radios).toHaveLength(10);
    expect(radios[0]!.attributes("aria-label")).toBe("0.5 of 5");
  });

  it("emits the clicked value", async () => {
    const wrapper = mount(Rating);
    await wrapper.findAll("[role=radio]")[2]!.trigger("click");
    expect(wrapper.emitted("update:modelValue")?.at(-1)).toEqual([3]);
  });

  it("drops the motion classes with disableAnimation", () => {
    expect(mount(Rating).html()).toContain("motion-safe:transition-[opacity,scale]");
    expect(mount(Rating, { props: { disableAnimation: true } }).html()).not.toContain(
      "motion-safe:",
    );
  });
});
