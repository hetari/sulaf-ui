import { TooltipProvider } from "@sulaf/ui/components/ui/tooltip";
import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { computed, defineComponent, h } from "vue";

import type { VideoPlayerContext } from "../video-player/context";
import { provideVideoPlayerContext } from "../video-player/context";
import VideoQuality from "./VideoQuality.vue";

function setup(state: { chapters?: object[]; qualities?: object[] }) {
  return mount(
    defineComponent(() => {
      provideVideoPlayerContext({
        chapters: computed(() => state.chapters ?? []),
        currentTime: computed(() => 0),
        qualities: computed(() => state.qualities ?? []),
        quality: computed(() => "auto"),
        qualityLabel: computed(() => "Auto"),
        activeRendition: computed(() => null),
        disableAnimation: computed(() => true),
        lockControls: vi.fn(),
      } as unknown as VideoPlayerContext);
      return () => h(TooltipProvider, () => h(VideoQuality));
    }),
  );
}

describe("VideoQuality", () => {
  it("renders nothing without a second level", () => {
    expect(
      setup({ qualities: [{ id: "a", height: 360 }] })
        .find("button")
        .exists(),
    ).toBe(false);
  });

  it("names its button", () => {
    const button = setup({
      qualities: [
        { id: "a", height: 360 },
        { id: "b", height: 720 },
      ],
    }).get("button");
    expect(button.attributes("aria-label")).toBe("Quality: Auto");
  });
});
