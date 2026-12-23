import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, h, shallowRef } from "vue";

import { type AudioPlayerContext, provideAudioPlayerContext } from "../audio-player/context";
import AudioWaveformLoop from "./AudioWaveformLoop.vue";

// jsdom has no ResizeObserver; Reka's slider needs one.
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

function mountLoop(props: Record<string, unknown>) {
  const loopRegion = shallowRef<[number, number] | null>(null);
  const wrapper = mount(
    defineComponent({
      setup() {
        provideAudioPlayerContext({
          duration: shallowRef(100),
          loopRegion,
        } as unknown as AudioPlayerContext);
        return () => h(AudioWaveformLoop, props);
      },
    }),
  );
  return { wrapper, loopRegion };
}

describe("AudioWaveformLoop", () => {
  it("gives the region to the player, and clears it", () => {
    const { wrapper, loopRegion } = mountLoop({ defaultValue: [8, 16], startLabel: "From" });
    expect(loopRegion.value).toEqual([8, 16]);
    expect(wrapper.find('[aria-label="From"]').exists()).toBe(true);
    wrapper.unmount();
    expect(loopRegion.value).toBeNull();
  });

  it("keeps null apart from an absent model", () => {
    const { loopRegion } = mountLoop({ modelValue: null, defaultValue: [8, 16] });
    expect(loopRegion.value).toBeNull();
  });
});
