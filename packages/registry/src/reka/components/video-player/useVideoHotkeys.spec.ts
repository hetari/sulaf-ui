import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { computed, defineComponent, h, nextTick, shallowRef } from "vue";

import type { VideoPlayerContext } from "./context";
import { useVideoHotkeys } from "./useVideoHotkeys";

async function setup(options: { rtl?: boolean; enabled?: boolean } = {}) {
  const container = shallowRef<HTMLElement | null>(null);
  const player = {
    container: computed(() => container.value),
    paused: computed(() => false),
    notify: vi.fn(),
    togglePlay: vi.fn(),
    seekBy: vi.fn(),
  };
  const wrapper = mount(
    defineComponent(() => {
      useVideoHotkeys(
        player as unknown as VideoPlayerContext,
        options.rtl ?? false,
        options.enabled ?? true,
      );
      return () => h("div", { ref: container }, [h("button"), h("input")]);
    }),
  );
  await nextTick();
  const press = (selector: string | null, key: string, init: KeyboardEventInit = {}) => {
    const target = selector ? wrapper.element.querySelector(selector)! : wrapper.element;
    const event = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true, ...init });
    target.dispatchEvent(event);
    return event;
  };
  return { player, press };
}

describe("useVideoHotkeys", () => {
  it("handles its keys and leaves the others alone", async () => {
    const { player, press } = await setup();
    expect(press(null, " ").defaultPrevented).toBe(true);
    expect(press(null, "q").defaultPrevented).toBe(false);
    expect(player.togglePlay).toHaveBeenCalledTimes(1);
  });

  it("leaves Space to a focused button, but not K", async () => {
    const { player, press } = await setup();
    press("button", " ");
    expect(player.togglePlay).not.toHaveBeenCalled();
    press("button", "k");
    expect(player.togglePlay).toHaveBeenCalledTimes(1);
  });

  it("ignores inputs, modifiers and the off switch", async () => {
    const on = await setup();
    on.press("input", "k");
    on.press(null, "k", { ctrlKey: true });
    expect(on.player.togglePlay).not.toHaveBeenCalled();

    const off = await setup({ enabled: false });
    off.press(null, "k");
    expect(off.player.togglePlay).not.toHaveBeenCalled();
  });

  it("flips the arrows in right-to-left, and steps no frame while playing", async () => {
    const { player, press } = await setup({ rtl: true });
    press(null, "ArrowRight");
    expect(player.seekBy).toHaveBeenCalledWith(-5);
    press(null, ".");
    expect(player.seekBy).toHaveBeenCalledTimes(1);
  });
});
