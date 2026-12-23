import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, h, ref, shallowRef } from "vue";

import { AudioPlayer } from "../audio-player";
import { type AudioPlayerContext, provideAudioPlayerContext } from "../audio-player/context";
import AudioClip from "./AudioClip.vue";
import AudioClipList from "./AudioClipList.vue";

const clip = { src: "/a.mp3", title: "Drums", bpm: 120 };

describe("AudioClipList", () => {
  it("says which clip started", () => {
    const wrapper = mount(AudioClipList, { props: { clips: [clip] } });
    wrapper.findComponent(AudioPlayer).vm.$emit("play");
    expect(wrapper.emitted("play")).toEqual([[clip]]);
  });

  it("guesses only the values you left out", async () => {
    const stat = vi.fn(async () => ({ label: "A minor" }));
    const wrapper = mount(
      defineComponent({
        setup() {
          provideAudioPlayerContext({
            instance: shallowRef({ stat }),
            status: ref("ready"),
            playing: ref(false),
            ended: ref(false),
            disableAnimation: ref(false),
          } as unknown as AudioPlayerContext);
          return () => h(AudioClip, { clip, analyze: true });
        },
      }),
      { global: { stubs: { AudioWaveform: true } } },
    );
    await flushPromises();
    expect(stat).toHaveBeenCalledExactlyOnceWith("key", { method: "pcp" });
    expect(wrapper.text()).toContain("120 BPM · A minor");
  });
});
