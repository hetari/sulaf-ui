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
