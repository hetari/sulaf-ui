import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent, ref } from "vue";

import { Swap, SwapOff, SwapOn } from ".";

const wrappers: { unmount: () => void }[] = [];
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount();
});

function render(props: Record<string, unknown> = {}) {
  const wrapper = mount(
    defineComponent({
      components: { Swap, SwapOn, SwapOff },
      setup: () => ({ props }),
      template: `<Swap v-bind="props"><SwapOn>on</SwapOn><SwapOff>off</SwapOff></Swap>`,
    }),
  );
  wrappers.push(wrapper);
  return wrapper;
}

describe("Swap", () => {
  it("starts off and hides the on part from screen readers", () => {
    const wrapper = render();
    expect(wrapper.get("[data-slot=swap]").attributes("data-state")).toBe("off");
    expect(wrapper.get("[data-slot=swap-on]").attributes("aria-hidden")).toBe("true");
    expect(wrapper.get("[data-slot=swap-off]").attributes("aria-hidden")).toBeUndefined();
  });

  it("starts on with defaultSwapped", () => {
    const wrapper = render({ defaultSwapped: true });
    expect(wrapper.get("[data-slot=swap]").attributes("data-state")).toBe("on");
  });

  it("toggles on click, Enter and Space", async () => {
    const wrapper = render();
    const root = wrapper.get("[data-slot=swap]");
    expect(root.attributes("role")).toBe("button");
    await root.trigger("click");
    expect(root.attributes("aria-pressed")).toBe("true");
    await root.trigger("keydown", { key: "Enter" });
    expect(root.attributes("aria-pressed")).toBe("false");
    await root.trigger("keydown", { key: " " });
    expect(root.attributes("aria-pressed")).toBe("true");
  });

  it("does nothing when disabled", async () => {
    const wrapper = render({ disabled: true });
    const root = wrapper.get("[data-slot=swap]");
    await root.trigger("click");
    expect(root.attributes("data-state")).toBe("off");
    expect(root.attributes("tabindex")).toBeUndefined();
  });

  it("follows the pointer in hover mode", async () => {
    const wrapper = render({ activationMode: "hover" });
    const root = wrapper.get("[data-slot=swap]");
    expect(root.attributes("role")).toBe("button");
    // A mouse click has a `detail`. Without it, the click comes from the keyboard.
    await root.trigger("click", { detail: 1 });
    expect(root.attributes("data-state")).toBe("off");
    await root.trigger("pointerenter", { pointerType: "mouse" });
    expect(root.attributes("data-state")).toBe("on");
    await root.trigger("pointerleave", { pointerType: "mouse" });
    expect(root.attributes("data-state")).toBe("off");
  });

  it("toggles from the keyboard in hover mode", async () => {
    const wrapper = render({ activationMode: "hover" });
    const root = wrapper.get("[data-slot=swap]");
    await root.trigger("keydown", { key: "Enter" });
    expect(root.attributes("data-state")).toBe("on");
  });

  it("has no transition with disableAnimation", () => {
    const wrapper = render({ disableAnimation: true });
    for (const part of ["swap-on", "swap-off"]) {
      const classes = wrapper.get(`[data-slot=${part}]`).classes();
      expect(
        classes.filter((name) => name.includes("transition") || name.includes("duration")),
      ).toEqual([]);
    }
  });

  it("only fades for a user who asks for reduced motion", () => {
    const wrapper = render({ disableAnimation: false, animation: "rotate" });
    for (const part of ["swap-on", "swap-off"]) {
      const classes = wrapper.get(`[data-slot=${part}]`).classes();
      // jsdom has no media queries, so check that all movement is behind `motion-safe:`.
      expect(classes).toContain("transition-opacity");
      const movement = classes.filter((name) =>
        ["rotate", "scale", "transform"].some((word) => name.includes(word)),
      );
      expect(movement.length).toBeGreaterThan(0);
      expect(movement.every((name) => name.startsWith("motion-safe:"))).toBe(true);
    }
  });

  it("leaves faster than it enters", async () => {
    const wrapper = render({ animation: "scale" });
    const on = wrapper.get("[data-slot=swap-on]");
    const off = wrapper.get("[data-slot=swap-off]");
    expect(on.classes()).toContain("duration-150");
    expect(off.classes()).toContain("duration-250");
    await wrapper.get("[data-slot=swap]").trigger("click");
    expect(on.classes()).toContain("duration-250");
    expect(off.classes()).toContain("duration-150");
  });

  it("turns both faces together in a flip, and only fades with reduced motion", () => {
    const wrapper = render({ animation: "flip" });
    for (const part of ["swap-on", "swap-off"]) {
      const classes = wrapper.get(`[data-slot=${part}]`).classes();
      expect(classes).toContain("duration-400");
      expect(classes).toContain("transition-opacity");
      expect(classes).toContain("motion-safe:transition-transform");
      const turns = classes.filter((name) => name.includes("rotateY"));
      expect(turns).toHaveLength(1);
      expect(turns[0]?.startsWith("motion-safe:")).toBe(true);
    }
  });

  it("works with v-model:swapped", async () => {
    const swapped = ref(true);
    const wrapper = mount(
      defineComponent({
        components: { Swap, SwapOn, SwapOff },
        setup: () => ({ swapped }),
        template: `<Swap v-model:swapped="swapped"><SwapOn>on</SwapOn><SwapOff>off</SwapOff></Swap>`,
      }),
    );
    wrappers.push(wrapper);
    await wrapper.get("[data-slot=swap]").trigger("click");
    expect(swapped.value).toBe(false);
    swapped.value = true;
    await wrapper.vm.$nextTick();
    expect(wrapper.get("[data-slot=swap]").attributes("data-state")).toBe("on");
  });
});
