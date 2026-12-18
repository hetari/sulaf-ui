import { flushPromises, mount } from "@vue/test-utils";
import { normalizeColor } from "reka-ui";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, ref } from "vue";

import { ColorPicker, ColorPickerContent, ColorPickerTrigger } from ".";
import { formatColorPickerHex } from "./useColorPicker";

// jsdom has no ResizeObserver; Reka's slider and popper need one.
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

const wrappers: { unmount: () => void }[] = [];
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount();
  document.body.innerHTML = "";
});

async function render(template: string, start?: string) {
  const model = ref(start);
  const onOpen = vi.fn();
  wrappers.push(
    mount(
      defineComponent({
        components: { ColorPicker, ColorPickerContent, ColorPickerTrigger },
        setup: () => ({ model, onOpen }),
        template,
      }),
      { attachTo: document.body },
    ),
  );
  await flushPromises();
  return { model, onOpen };
}

const find = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.body.querySelector<T>(selector);
const trigger = () => find<HTMLButtonElement>('[data-slot="color-picker-trigger"]')!;
const content = () => find('[data-slot="color-picker-content"]');
const area = () => find('[data-slot="color-picker-area"]')!;

async function press(element: Element, key: string, times = 1) {
  for (let i = 0; i < times; i++) {
    element.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
    // Key presses must land one after the other.
    // oxlint-disable-next-line no-await-in-loop
    await flushPromises();
  }
}

const full = `<ColorPicker v-model="model" open><ColorPickerTrigger /><ColorPickerContent /></ColorPicker>`;

describe("formatColorPickerHex", () => {
  it("drops alpha when withAlpha is false", () => {
    expect(formatColorPickerHex(normalizeColor("#3b82f680"), false)).toBe("#3b82f6");
  });

  it("keeps 6-digit hex for opaque colors when withAlpha is true", () => {
    expect(formatColorPickerHex(normalizeColor("#56d799"), true)).toBe("#56d799");
  });

  it("emits 8-digit hex for transparent colors when withAlpha is true", () => {
    const color = { ...normalizeColor("#3b82f6"), alpha: 0.5 };
    expect(formatColorPickerHex(color, true)).toBe("#3b82f680");
  });
});

describe("ColorPicker", () => {
  it.each(["", "red", "#12"])("shows defaultValue for the invalid model %j", async (start) => {
    const { model } = await render(
      `<ColorPicker v-model="model" default-value="#56d799"><ColorPickerTrigger /></ColorPicker>`,
      start,
    );
    expect(trigger().textContent).toContain("#56d799");
    expect(model.value).toBe(start);
  });

  it("follows the model and ignores invalid strings", async () => {
    const { model } = await render(full, "#56d799");
    model.value = "#ff0000";
    await flushPromises();
    model.value = "nope";
    await flushPromises();
    expect(trigger().textContent).toContain("#ff0000");
  });

  it("opens with default-open and reports update:open", async () => {
    const { onOpen } = await render(
      `<ColorPicker default-open @update:open="onOpen"><ColorPickerTrigger /><ColorPickerContent /></ColorPicker>`,
    );
    expect(content()).not.toBeNull();
    trigger().click();
    await flushPromises();
    expect(onOpen).toHaveBeenCalledWith(false);
  });

  it("forwards popover content props", async () => {
    await render(
      `<ColorPicker open><ColorPickerTrigger /><ColorPickerContent side="top" :avoid-collisions="false" /></ColorPicker>`,
    );
    expect(content()!.getAttribute("data-side")).toBe("top");
  });

  it("keeps the chosen hue when the color starts black", async () => {
    const { model } = await render(full, "#000000");
    await press(
      find('[data-slot="color-picker-content"] [aria-label="Hue"][role="slider"]')!,
      "PageUp",
      12,
    );
    await press(area().querySelector('[role="slider"]')!, "PageUp", 3);
    await press(area().querySelector('[role="slider"]')!, "End", 12);
    expect(model.value).toBe("#009900");
  });

  it("does not remount the area when it is dragged to grey", async () => {
    await render(full, "#009900");
    const before = area();
    await press(before.querySelector('[role="slider"]')!, "Home", 12);
    expect(area()).toBe(before);
  });

  it("adds the hex to a given aria-label", async () => {
    await render(`<ColorPicker><ColorPickerTrigger aria-label="Stroke" /></ColorPicker>`);
    expect(trigger().getAttribute("aria-label")).toBe("Stroke, current #000000");
  });

  it("leaves the default trigger to its own text", async () => {
    await render(`<ColorPicker><ColorPickerTrigger /></ColorPicker>`);
    expect(trigger().hasAttribute("aria-label")).toBe(false);
  });

  it("turns off the trigger and the fields when disabled", async () => {
    await render(
      `<ColorPicker disabled open><ColorPickerTrigger /><ColorPickerContent /></ColorPicker>`,
    );
    expect(trigger().disabled).toBe(true);
    expect(find<HTMLInputElement>('input[aria-label="Hue"]')!.disabled).toBe(true);
    expect(find<HTMLInputElement>('input[aria-label="Hex color"]')!.disabled).toBe(true);
  });

  it("turns all animation off with disableAnimation", async () => {
    await render(
      `<ColorPicker disable-animation open><ColorPickerTrigger /><ColorPickerContent /></ColorPicker>`,
    );
    expect(content()!.classList).toContain("animate-none!");
    expect(content()!.classList).not.toContain("animation-duration-200");
  });

  it("closes faster than it opens", async () => {
    await render(full);
    expect(content()!.classList).toContain("animation-duration-200");
    expect(content()!.classList).toContain("data-[state=closed]:animation-duration-140");
  });

  it("keeps the press ring with disableAnimation, and eases it only for safe motion", async () => {
    await render(
      `<ColorPicker disable-animation open><ColorPickerTrigger /><ColorPickerContent /></ColorPicker>`,
    );
    const thumb = area().querySelector('[role="slider"]')!;
    expect(thumb.classList).toContain("not-data-disabled:group-active/control:ring-3");
    expect(thumb.classList).toContain("motion-safe:transition-shadow");
  });

  // jsdom runs no media queries, so check the classes that answer to reduced motion.
  it("drops popover movement for reduced motion", async () => {
    await render(full);
    expect(content()!.classList).not.toContain("animate-none!");
    expect(content()!.classList).toContain("motion-reduce:[--tw-enter-scale:1]!");
    expect(content()!.classList).toContain("motion-reduce:[--tw-enter-translate-y:0]!");
    expect(content()!.classList).toContain("motion-reduce:[--tw-exit-scale:1]!");
  });
});
