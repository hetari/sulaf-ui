import { describe, expect, it, vi } from "vitest";
import { effectScope, nextTick, ref } from "vue";

import type { AudioPlayerContext } from "./context";
import { useSeekSlider } from "./useSeekSlider";

function setup() {
  const player = {
    playing: ref(true),
    currentTime: ref(0),
    duration: ref(100),
    disableAnimation: ref(true),
    pause: vi.fn(() => (player.playing.value = false)),
    play: vi.fn(),
    seek: vi.fn((time: number) => (player.currentTime.value = time)),
  };
  const scope = effectScope();
  const slider = scope.run(() => useSeekSlider(player as unknown as AudioPlayerContext))!;
  return { player, slider, scope };
}

const pointer = (clientX: number) =>
  ({
    button: 0,
    clientX,
    pointerType: "mouse",
    currentTarget: { getBoundingClientRect: () => ({ left: 0, width: 100 }) },
  }) as unknown as PointerEvent;

describe("useSeekSlider", () => {
  it("seeks at once from the keys", async () => {
    const { player, slider, scope } = setup();
    slider.onUpdate([40]);
    await nextTick();
    expect(player.seek).toHaveBeenCalledWith(40);
    expect(slider.value.value).toBe(40);
    scope.stop();
  });

  it("holds the audio while dragged, and seeks on release", () => {
    const { player, slider, scope } = setup();
    slider.onPointerDown(pointer(10));
    slider.onPointerMove(pointer(50));
    slider.onUpdate([50]);
    expect(player.pause).toHaveBeenCalled();
    expect(player.seek).not.toHaveBeenCalled();
    window.dispatchEvent(new Event("pointerup"));
    expect(player.seek).toHaveBeenCalledWith(50);
    expect(player.play).toHaveBeenCalled();
    scope.stop();
  });

  it("does not play again after a drag to the end", () => {
    const { player, slider, scope } = setup();
    slider.onPointerDown(pointer(10));
    slider.onPointerMove(pointer(100));
    slider.onUpdate([100]);
    window.dispatchEvent(new Event("pointerup"));
    expect(player.play).not.toHaveBeenCalled();
    scope.stop();
  });
});
