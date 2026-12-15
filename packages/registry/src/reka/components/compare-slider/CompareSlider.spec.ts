import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, ref } from "vue";

import { CompareSlider, CompareSliderAfter, CompareSliderBefore, CompareSliderHandle } from ".";

// jsdom has no ResizeObserver; Reka's slider needs one.
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

function render(attrs = "") {
  const model = ref(50);
  const wrapper = mount(
    defineComponent({
      components: { CompareSlider, CompareSliderAfter, CompareSliderBefore, CompareSliderHandle },
      setup: () => ({ model }),
      template: `<CompareSlider v-model="model" ${attrs}>
        <CompareSliderBefore /><CompareSliderAfter /><CompareSliderHandle />
      </CompareSlider>`,
    }),
    { attachTo: document.body },
  );
  const clip = (side: string) =>
    wrapper.get<HTMLElement>(`[data-slot="compare-slider-${side}"]`).element.style.clipPath;
  return { model, clip, handle: wrapper.get('[role="slider"]') };
}

describe("CompareSlider", () => {
  it("cuts both sides at the position", async () => {
    const { model, clip, handle } = render();
    await handle.trigger("keydown", { key: "ArrowRight" });
    expect(model.value).toBe(51);
    expect(clip("before")).toBe("inset(0 49% 0 0)");
    expect(clip("after")).toBe("inset(0 0 0 51%)");
  });

  it("mirrors in rtl", async () => {
    const { model, clip, handle } = render(`dir="rtl"`);
    await handle.trigger("keydown", { key: "ArrowLeft" });
    expect(model.value).toBe(51);
    expect(clip("before")).toBe("inset(0 0 0 49%)");
  });

  it("moves down in a vertical slider", async () => {
    const { model, clip, handle } = render(`orientation="vertical"`);
    await handle.trigger("keydown", { key: "ArrowDown" });
    expect(model.value).toBe(51);
    expect(clip("after")).toBe("inset(51% 0 0 0)");
  });
});
