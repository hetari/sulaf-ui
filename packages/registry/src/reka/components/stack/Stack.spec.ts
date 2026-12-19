import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent, nextTick } from "vue";

import { Stack, StackItem } from ".";

const wrappers: { unmount: () => void }[] = [];
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount();
});

function render(props: Record<string, unknown> = {}) {
  const wrapper = mount(
    defineComponent({
      components: { Stack, StackItem },
      setup: () => ({ props }),
      template: `<Stack v-bind="props"><StackItem>a</StackItem><StackItem>b</StackItem></Stack>`,
    }),
  );
  wrappers.push(wrapper);
  return wrapper;
}

// The stack turns its motion on two frames after mount.
async function nextFrames() {
  const frame = () => new Promise((resolve) => requestAnimationFrame(resolve));
  await frame();
  await frame();
  await frame();
  await nextTick();
}

function classes(wrapper: ReturnType<typeof render>) {
  return wrapper
    .findAll("[data-slot=stack-item-wrapper]")
    .flatMap((item) => item.classes())
    .filter((name) => ["transition", "duration", "ease"].some((part) => name.includes(part)));
}

describe("Stack", () => {
  // Reduced motion is CSS only: movement waits for `motion-safe:`, and the fade stays.
  it("moves only when the user allows motion", async () => {
    const wrapper = render({ disableAnimation: false });
    await vi.waitFor(() => expect(classes(wrapper).length).toBeGreaterThan(0));
    const names = classes(wrapper).filter((name) => name.includes("transition"));
    expect(new Set(names)).toEqual(
      new Set([
        "motion-safe:transition-[translate,scale,opacity,clip-path]",
        "motion-reduce:transition-opacity",
      ]),
    );
  });

  it("does not animate the first layout", () => {
    expect(classes(render({ defaultExpanded: true }))).toEqual([]);
  });

  it("has no motion with disableAnimation", async () => {
    const wrapper = render({ disableAnimation: true });
    await nextFrames();
    expect(classes(wrapper)).toEqual([]);
    expect(wrapper.get("[data-slot=stack]").attributes("disableanimation")).toBeUndefined();
  });
});
