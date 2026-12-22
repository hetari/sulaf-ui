import { flushPromises, mount } from "@vue/test-utils";
import { describe, expect, it, vi } from "vitest";
import { defineComponent, h, shallowRef } from "vue";

import { useVideoPlayer } from "./useVideoPlayer";

// jsdom cannot load Video.js, so the element and its store are fakes.
vi.mock("./source", () => ({ loadPlayer: () => Promise.resolve() }));

const unsubscribe = vi.fn();
const store = {
  state: {
    currentTime: 10,
    duration: 100,
    volume: 0.25,
    muted: false,
    videoRenditionList: [
      { id: "low", height: 360 },
      { id: "high", height: 1080 },
      { id: "copy", height: 360 },
    ],
  },
  subscribe: () => unsubscribe,
  seek: vi.fn(),
  setVolume: vi.fn(),
  setMuted: vi.fn(),
  get currentTime() {
    return this.state.currentTime;
  },
  get duration() {
    return this.state.duration;
  },
};

customElements.define(
  "video-player",
  class extends HTMLElement {
    store = store;
  },
);

async function setup() {
  let player!: ReturnType<typeof useVideoPlayer>;
  const element = shallowRef<HTMLElement>();
  const wrapper = mount(
    defineComponent(() => {
      player = useVideoPlayer(element, element);
      return () => h("video-player", { ref: element });
    }),
    { attachTo: document.body },
  );
  await flushPromises();
  return { player, wrapper };
}

describe("useVideoPlayer", () => {
  it("lists each height once, the highest first", async () => {
    const { player, wrapper } = await setup();
    expect(player.qualities.value.map((rendition) => rendition.id)).toEqual(["high", "low"]);
    wrapper.unmount();
    expect(unsubscribe).toHaveBeenCalled();
  });

  it("keeps a seek inside the media", async () => {
    const { player, wrapper } = await setup();
    player.seekBy(-60);
    player.seekBy(500);
    expect(store.seek.mock.calls).toEqual([[0], [100]]);
    wrapper.unmount();
  });

  it("sets the gain as the square of the level, and mutes at zero", async () => {
    const { player, wrapper } = await setup();
    expect(player.level.value).toBe(0.5);
    player.setLevel(0.5);
    expect(store.setVolume).toHaveBeenCalledWith(0.25);
    store.setVolume.mockClear();
    player.setLevel(0);
    expect(store.setVolume).not.toHaveBeenCalled();
    expect(store.setMuted).toHaveBeenLastCalledWith(true);
    wrapper.unmount();
  });
});
