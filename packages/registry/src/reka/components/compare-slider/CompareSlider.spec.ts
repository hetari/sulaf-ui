import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick, ref } from "vue";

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
  const glides = () =>
    ["before", "after", "handle"].map((part) =>
      [...wrapper.get(`[data-slot="compare-slider-${part}"]`).element.classList].filter((name) =>
        name.includes("transition-"),
      ),
    );
  return { model, clip, glides, handle: wrapper.get('[role="slider"]') };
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

  describe("animation", () => {
    // CSS does the reduced motion check, so the glide must sit behind `motion-safe:`.
    it("glides to a value from outside, only when motion is safe", async () => {
      const { model, glides } = render();
      expect(glides()).toEqual([[], [], []]);
      model.value = 100;
      await nextTick();
      expect(glides()).toEqual([
        ["motion-safe:transition-[clip-path]"],
        ["motion-safe:transition-[clip-path]"],
        ["motion-safe:transition-[left,right,top]"],
      ]);
    });

    it("stays still for the keys and for small steps from outside", async () => {
      const { model, glides, handle } = render();
      await handle.trigger("keydown", { key: "End" });
      expect(model.value).toBe(100);
      expect(glides()).toEqual([[], [], []]);
      model.value = 98;
      await nextTick();
      expect(glides()).toEqual([[], [], []]);
    });

    it("does not glide with disableAnimation", async () => {
      const { model, clip, glides } = render("disable-animation");
      model.value = 100;
      await nextTick();
      expect(clip("after")).toBe("inset(0 0 0 100%)");
      expect(glides()).toEqual([[], [], []]);
    });
  });
});
