import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { computed, defineComponent, h, nextTick, shallowRef } from "vue";

import type { VideoPlayerContext } from "../video-player/context";
import { provideVideoPlayerContext } from "../video-player/context";
import VideoHotkey from "./VideoHotkey.vue";

async function setup(keys: string) {
  const container = shallowRef<HTMLElement | null>(null);
  const action = vi.fn();
  const wrapper = mount(
    defineComponent(() => {
      provideVideoPlayerContext({
        container: computed(() => container.value),
      } as unknown as VideoPlayerContext);
      return () =>
        h("div", { ref: container }, [h("button"), h("input"), h(VideoHotkey, { keys, action })]);
    }),
  );
  await nextTick();
  const press = (key: string, init: KeyboardEventInit = {}, selector?: string) => {
    const target = selector ? wrapper.element.querySelector(selector)! : wrapper.element;
    target.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, ...init }));
  };
  return { action, press };
}

describe("VideoHotkey", () => {
  it("compares the modifiers", async () => {
    const { action, press } = await setup("Shift+ArrowRight");
    press("ArrowRight");
    expect(action).not.toHaveBeenCalled();
    press("ArrowRight", { shiftKey: true });
    expect(action).toHaveBeenCalledTimes(1);
  });

  it.each(["<", "?", "+"])("matches %s even though it needs Shift", async (symbol) => {
    const { action, press } = await setup(symbol);
    press(symbol, { shiftKey: true });
    expect(action).toHaveBeenCalledTimes(1);
  });

  it("leaves inputs alone, and Space on a button", async () => {
    const { action, press } = await setup("Space");
    press(" ", {}, "input");
    press(" ", {}, "button");
    expect(action).not.toHaveBeenCalled();
    press(" ");
    expect(action).toHaveBeenCalledTimes(1);
  });
});
