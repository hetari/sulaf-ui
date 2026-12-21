import { mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick, ref } from "vue";

import { AngleSlider, AngleSliderThumb } from ".";
import { getValueAtPoint, snapValue } from "./geometry";

function render(template: string, start: number[]) {
  const model = ref(start);
  const wrapper = mount(
    defineComponent({
      components: { AngleSlider, AngleSliderThumb },
      setup: () => ({ model }),
      template,
    }),
  );
  return { model, wrapper, thumbs: wrapper.findAll('[role="slider"]') };
}

const one = `<AngleSlider v-model="model" :max="360"><AngleSliderThumb /></AngleSlider>`;

describe("geometry", () => {
  const options = {
    min: 0,
    max: 360,
    startAngle: -90,
    endAngle: 270,
    inverted: false,
    rtl: false,
  };

  it("reads the value under the pointer, mirrored in rtl", () => {
    expect(getValueAtPoint(10, 0, options)).toBe(90);
    expect(getValueAtPoint(10, 0, { ...options, rtl: true })).toBe(270);
  });

  it("takes the nearer end in the gap of a partial arc", () => {
    const half = { ...options, startAngle: 180, endAngle: 360 };
    expect(getValueAtPoint(10, 1, half)).toBe(360);
    expect(getValueAtPoint(-10, 1, half)).toBe(0);
  });

  it("snaps to steps counted from min", () => {
    expect(snapValue(0.3, 0, 1, 0.1)).toBe(0.3);
    expect(snapValue(8, 5, 100, 10)).toBe(5);
  });
});

describe("AngleSlider", () => {
  it("moves with the keyboard", async () => {
    const { model, thumbs } = render(one, [20]);
    await thumbs[0]!.trigger("keydown", { key: "ArrowUp" });
    expect(model.value).toEqual([21]);
    await thumbs[0]!.trigger("keydown", { key: "PageDown" });
    expect(model.value).toEqual([11]);
    await thumbs[0]!.trigger("keydown", { key: "End" });
    expect(model.value).toEqual([360]);
  });

  it("swaps left and right in rtl", async () => {
    const { model, thumbs } = render(
      `<AngleSlider v-model="model" dir="rtl"><AngleSliderThumb /></AngleSlider>`,
      [20],
    );
    await thumbs[0]!.trigger("keydown", { key: "ArrowLeft" });
    expect(model.value).toEqual([21]);
  });

  it("adds with up and follows the dial with left and right when inverted", async () => {
    const { model, thumbs } = render(
      `<AngleSlider v-model="model" inverted><AngleSliderThumb /></AngleSlider>`,
      [20],
    );
    await thumbs[0]!.trigger("keydown", { key: "ArrowUp" });
    expect(model.value).toEqual([21]);
    await thumbs[0]!.trigger("keydown", { key: "ArrowRight" });
    expect(model.value).toEqual([20]);
  });

  it("keeps the minimum gap between thumbs", async () => {
    const { model, thumbs } = render(
      `<AngleSlider v-model="model" :min-steps-between-thumbs="5">
        <AngleSliderThumb :index="0" /><AngleSliderThumb :index="1" />
      </AngleSlider>`,
      [10, 15],
    );
    await thumbs[0]!.trigger("keydown", { key: "ArrowUp" });
    expect(model.value).toEqual([10, 15]);
  });

  it("submits each value in a form", () => {
    const { wrapper } = render(`<AngleSlider v-model="model" name="angle" />`, [10, 20]);
    expect(wrapper.findAll('input[name="angle[]"]')).toHaveLength(2);
  });
});

describe("AngleSlider glide", () => {
  const quiet = `<AngleSlider v-model="model" :max="360" disable-animation>
    <AngleSliderThumb />
  </AngleSlider>`;

  function stubReducedMotion(reduce: boolean) {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: reduce && query.includes("reduce"),
      addEventListener: () => {},
      removeEventListener: () => {},
    }));
  }

  /** Where the thumb is drawn when the dial starts at `value`. */
  const getStyleAt = (value: number) => render(quiet, [value]).thumbs[0]!.attributes("style");

  beforeEach(() => {
    vi.useFakeTimers();
    stubReducedMotion(false);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("glides to a value set from outside, and reports it at once", async () => {
    const { model, thumbs } = render(one, [0]);
    model.value = [90];
    await nextTick();
    expect(thumbs[0]!.attributes("aria-valuenow")).toBe("90");
    expect(thumbs[0]!.attributes("style")).toBe(getStyleAt(0));
    await vi.advanceTimersByTimeAsync(400);
    expect(thumbs[0]!.attributes("style")).toBe(getStyleAt(90));
  });

  it("follows the keyboard with no glide", async () => {
    const { thumbs } = render(one, [0]);
    await thumbs[0]!.trigger("keydown", { key: "PageUp" });
    expect(thumbs[0]!.attributes("style")).toBe(getStyleAt(10));
  });

  it.each([
    ["disableAnimation", quiet, false],
    ["reduced motion", one, true],
  ])("jumps to the value with %s", async (_, template, reduce) => {
    stubReducedMotion(reduce);
    const { model, thumbs } = render(template, [0]);
    model.value = [90];
    await nextTick();
    expect(thumbs[0]!.attributes("style")).toBe(getStyleAt(90));
  });
});
