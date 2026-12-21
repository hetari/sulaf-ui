import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it } from "vitest";
import { defineComponent } from "vue";

import { SpeedDial, SpeedDialAction, SpeedDialContent, SpeedDialItem, SpeedDialTrigger } from ".";

const wrappers: { unmount: () => void }[] = [];
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount();
});

function render(props: Record<string, unknown> = {}) {
  const wrapper = mount(
    defineComponent({
      components: {
        SpeedDial,
        SpeedDialAction,
        SpeedDialContent,
        SpeedDialItem,
        SpeedDialTrigger,
      },
      setup: () => ({ props }),
      template: `<SpeedDial v-bind="props">
        <SpeedDialContent><SpeedDialItem><SpeedDialAction>a</SpeedDialAction></SpeedDialItem></SpeedDialContent>
        <SpeedDialTrigger>+</SpeedDialTrigger>
      </SpeedDial>`,
    }),
  );
  wrappers.push(wrapper);
  return wrapper;
}

const classes = (wrapper: ReturnType<typeof render>, slot: string) =>
  wrapper.get(`[data-slot=speed-dial-${slot}]`).classes();

describe("SpeedDial animation", () => {
  it("turns all animation off with disableAnimation", () => {
    const wrapper = render({ disableAnimation: true });
    const item = classes(wrapper, "item").join(" ");
    expect(item).not.toContain("transition");
    expect(item).not.toContain("duration");
  });

  it("closes faster than it opens", () => {
    const item = classes(render(), "item");
    expect(item).toContain("motion-safe:duration-[160ms,240ms,240ms,240ms]");
    expect(item).toContain("motion-safe:data-[state=closed]:duration-[140ms]");
  });

  // Reduced motion is CSS only, so every motion class of an item needs `motion-safe:`.
  it("leaves reduced motion to CSS when disableAnimation is false", () => {
    const motion = classes(render(), "item").filter(
      (name) => name.includes("transition") || name.includes("duration") || name.includes("ease"),
    );
    expect(motion.length).toBeGreaterThan(0);
    expect(motion.every((name) => name.startsWith("motion-safe:"))).toBe(true);
  });
});
