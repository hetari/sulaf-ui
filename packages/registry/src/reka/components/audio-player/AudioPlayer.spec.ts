import { mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createSSRApp, h, ref, shallowRef } from "vue";
import { renderToString } from "vue/server-renderer";

import AudioPlayer from "./AudioPlayer.vue";
import AudioPlayerSpeed from "./AudioPlayerSpeed.vue";

const { audio } = vi.hoisted(() => ({ audio: {} as Record<string, any> }));
vi.mock("./useAudio", () => ({ useAudio: () => audio }));

// An empty slot would render the default parts.
const slots = { default: () => h("span") };

const press = (wrapper: ReturnType<typeof mount>, key: string) =>
  wrapper.get('[data-slot="audio-player"]').trigger("keydown", { key });

describe("AudioPlayer", () => {
  beforeEach(() => {
    localStorage.clear();
    Object.assign(audio, {
      status: ref("ready"),
      playing: ref(false),
      ended: ref(false),
      currentTime: ref(0),
      duration: ref(100),
      rate: ref(1),
      peaks: shallowRef(null),
      peaksFailed: ref(false),
      loopRegion: shallowRef(null),
      toggle: vi.fn(),
      seek: vi.fn(),
      seekBy: vi.fn(),
    });
  });

  it("maps the keys", async () => {
    const wrapper = mount(AudioPlayer, { slots: { default: () => h("input") } });
    await press(wrapper, "k");
    await press(wrapper, "l");
    await press(wrapper, "5");
    await press(wrapper, "End");
    expect(audio.toggle).toHaveBeenCalledOnce();
    expect(audio.seekBy).toHaveBeenCalledWith(10);
    expect(audio.seek.mock.calls).toEqual([[50], [100]]);
    await wrapper.get("input").trigger("keydown", { key: "k" });
    expect(audio.toggle).toHaveBeenCalledOnce();
  });

  it("adds up skips", async () => {
    const wrapper = mount(AudioPlayer, { slots });
    await press(wrapper, "l");
    await press(wrapper, "l");
    expect(wrapper.text()).toContain("+20 seconds");
  });

  it("steps through the speeds of the list", async () => {
    const wrapper = mount(AudioPlayer, {
      slots: { default: () => h(AudioPlayerSpeed, { speeds: [2, 1, 1.5] }) },
    });
    await press(wrapper, ">");
    expect(wrapper.emitted("update:rate")).toEqual([[1.5]]);
  });

  it("starts at defaultRate, and follows rate", async () => {
    const wrapper = mount(AudioPlayer, {
      props: { defaultRate: 1.5 },
      slots,
    });
    await press(wrapper, ">");
    expect(wrapper.emitted("update:rate")).toEqual([[1.75]]);
    await wrapper.setProps({ rate: 1 });
    await press(wrapper, "<");
    expect(wrapper.emitted("update:rate")!.at(-1)).toEqual([0.75]);
  });

  it("keeps the volume level through mute", async () => {
    const wrapper = mount(AudioPlayer, { slots });
    await press(wrapper, "ArrowDown");
    await press(wrapper, "m");
    expect(wrapper.text()).toContain("Muted");
    await press(wrapper, "m");
    expect(wrapper.text()).toContain("Volume 95%");
  });

  it("renders on the server", async () => {
    const html = await renderToString(
      createSSRApp({ render: () => h(AudioPlayer, { title: "Song" }) }),
    );
    expect(html).toContain('aria-label="Song"');
  });
});
