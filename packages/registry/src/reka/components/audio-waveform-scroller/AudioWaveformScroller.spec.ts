import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, h, ref, shallowRef } from "vue";

import { type AudioPlayerContext, provideAudioPlayerContext } from "../audio-player/context";
import AudioWaveformScroller from "./AudioWaveformScroller.vue";

function mountScroller(props: Record<string, unknown> = {}) {
  return mount(
    defineComponent({
      setup() {
        provideAudioPlayerContext({
          status: ref("ready"),
          playing: ref(false),
          currentTime: ref(0),
          duration: ref(100),
          peaks: shallowRef(null),
          peaksFailed: ref(false),
          markers: shallowRef([]),
          disableAnimation: ref(false),
          loadPeaks: vi.fn(),
        } as unknown as AudioPlayerContext);
        return () => h(AudioWaveformScroller, props);
      },
    }),
  );
}

describe("AudioWaveformScroller", () => {
  it("steps the zoom, and keeps the last button focusable", async () => {
    const wrapper = mountScroller({ defaultZoom: 8, zoomLevels: [4, 8] });
    const zoomIn = wrapper.get('[aria-label="Zoom in"]');
    await zoomIn.trigger("click");
    expect(wrapper.text()).toContain("4 s in view");
    expect(zoomIn.attributes("aria-disabled")).toBe("true");
    expect(zoomIn.attributes("disabled")).toBeUndefined();
    expect(wrapper.findComponent(AudioWaveformScroller).emitted("update:zoom")).toEqual([[4]]);
  });
});
