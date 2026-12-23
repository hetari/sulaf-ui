import { mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, h, ref, shallowRef } from "vue";

import type { AudioMarker } from "../audio-player";
import { type AudioPlayerContext, provideAudioPlayerContext } from "../audio-player/context";
import AudioChapters from "./AudioChapters.vue";

const chapters = [
  { start: 30, title: "Verse" },
  { start: 0, title: "Intro" },
];

describe("AudioChapters", () => {
  it("sorts, marks the current chapter, and plays the one you pick", async () => {
    const player = {
      status: ref("ready"),
      currentTime: ref(31),
      markers: shallowRef<AudioMarker[]>([]),
      seek: vi.fn(),
      play: vi.fn(),
    };
    const wrapper = mount(
      defineComponent({
        setup() {
          provideAudioPlayerContext(player as unknown as AudioPlayerContext);
          return () => h(AudioChapters, { chapters });
        },
      }),
    );
    const buttons = wrapper.findAll('[data-slot="audio-chapter"]');
    expect(player.markers.value.map((m) => m.title)).toEqual(["Intro", "Verse"]);
    expect(buttons[1]!.attributes("aria-current")).toBe("true");
    await buttons[0]!.trigger("click");
    expect(player.seek).toHaveBeenCalledWith(0);
    expect(player.play).toHaveBeenCalled();
    wrapper.unmount();
    expect(player.markers.value).toEqual([]);
  });
});
