import { describe, expect, it, vi } from "vitest";

import { runVideoAction } from "./actions";
import type { VideoPlayerContext } from "./context";

function fake(state: { playbackRate?: number; duration?: number }) {
  const store = { ...state, seek: vi.fn(), setPlaybackRate: vi.fn() };
  const player = {
    run: (action: (current: typeof store) => unknown) => action(store),
    seekBy: vi.fn(),
    volumeBy: vi.fn(),
  };
  return { store, player, context: player as unknown as VideoPlayerContext };
}

describe("runVideoAction", () => {
  it("passes the value to the step actions", () => {
    const { player, context } = fake({});
    runVideoAction(context, "seekStep", 30);
    runVideoAction(context, "volumeStep", -0.1);
    expect(player.seekBy).toHaveBeenCalledWith(30);
    expect(player.volumeBy).toHaveBeenCalledWith(-0.1);
  });

  it("goes to the next speed, and stops at the ends", () => {
    const between = fake({ playbackRate: 1.1 });
    runVideoAction(between.context, "speedUp");
    expect(between.store.setPlaybackRate).toHaveBeenCalledWith(1.25);

    const fastest = fake({ playbackRate: 2 });
    runVideoAction(fastest.context, "speedUp");
    expect(fastest.store.setPlaybackRate).not.toHaveBeenCalled();

    const slowest = fake({ playbackRate: 0.5 });
    runVideoAction(slowest.context, "speedDown");
    expect(slowest.store.setPlaybackRate).not.toHaveBeenCalled();
  });

  it("jumps to a percent only when the duration is known", () => {
    const known = fake({ duration: 200 });
    runVideoAction(known.context, "seekToPercent", 50);
    expect(known.store.seek).toHaveBeenCalledWith(100);

    const unknown = fake({ duration: Number.NaN });
    runVideoAction(unknown.context, "seekToPercent", 50);
    expect(unknown.store.seek).not.toHaveBeenCalled();
  });
});
