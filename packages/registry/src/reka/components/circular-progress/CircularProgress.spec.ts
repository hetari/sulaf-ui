import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { nextTick, reactive } from "vue";

import {
  CircularProgress,
  CircularProgressIndicator,
  CircularProgressRange,
  CircularProgressValueText,
} from ".";

function render(props: { modelValue?: number | null; max?: number; disableAnimation?: boolean }) {
  return mount({
    components: {
      CircularProgress,
      CircularProgressIndicator,
      CircularProgressRange,
      CircularProgressValueText,
    },
    setup: () => ({ props }),
    template: `<CircularProgress v-bind="props">
      <CircularProgressIndicator><CircularProgressRange /></CircularProgressIndicator>
      <CircularProgressValueText />
    </CircularProgress>`,
  });
}

describe("CircularProgress", () => {
  it("scales the ring and the text to max", () => {
    const wrapper = render({ modelValue: 50, max: 200 });
    expect(wrapper.find("circle").attributes("stroke-dashoffset")).toBe("75");
    expect(wrapper.text()).toBe("25%");
  });

  it("has no value while indeterminate", () => {
    const wrapper = render({ modelValue: null });
    expect(wrapper.attributes("data-state")).toBe("indeterminate");
    expect(wrapper.attributes("aria-valuenow")).toBeUndefined();
    expect(wrapper.text()).toBe("");
  });

  it("drops all motion with disableAnimation", () => {
    const wrapper = render({ modelValue: null, disableAnimation: true });
    expect(wrapper.find("svg").classes().join(" ")).not.toContain("animate-");
    expect(wrapper.find("circle").classes().join(" ")).not.toContain("transition");
    expect(wrapper.attributes("disableanimation")).toBeUndefined();
  });

  it("finishes its turn when a value arrives", async () => {
    const props = reactive<{ modelValue: number | null }>({ modelValue: null });
    const wrapper = render(props);
    const svg = wrapper.find("svg");
    expect(svg.classes()).not.toContain("motion-safe:animate-spin");

    props.modelValue = 40;
    await nextTick();
    expect(svg.classes()).toContain("motion-safe:animate-spin");

    await svg.trigger("animationiteration");
    expect(svg.classes()).not.toContain("motion-safe:animate-spin");
  });

  it("does not finish the turn with disableAnimation", async () => {
    const props = reactive<{ modelValue: number | null; disableAnimation: boolean }>({
      modelValue: null,
      disableAnimation: true,
    });
    const wrapper = render(props);
    props.modelValue = 40;
    await nextTick();
    expect(wrapper.find("svg").classes().join(" ")).not.toContain("animate-");
  });

  it("drains the arc before it hides it at 0", () => {
    expect(render({ modelValue: 0 }).find("circle").classes()).toContain("delay-[0ms,250ms]");
    expect(render({ modelValue: 5 }).find("circle").classes()).not.toContain("delay-[0ms,250ms]");
  });

  it("gates motion behind the reduced motion preference by default", () => {
    const wrapper = render({ modelValue: null });
    expect(wrapper.find("svg").classes()).toContain(
      "data-[state=indeterminate]:motion-safe:animate-spin",
    );
    expect(wrapper.find("svg").classes()).toContain(
      "data-[state=indeterminate]:motion-reduce:animate-pulse",
    );
    expect(wrapper.find("circle").classes()).toContain("motion-reduce:transition-none");
  });
});
