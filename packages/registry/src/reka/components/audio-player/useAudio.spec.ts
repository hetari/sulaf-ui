import { flushPromises } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { effectScope, ref } from "vue";

import type { UseAudioOptions } from "./types";
import { useAudio } from "./useAudio";

const { open } = vi.hoisted(() => ({ open: vi.fn() }));
vi.mock("audio", () => ({ default: open }));

/** The parts of an Audio.js instance that the hook uses. */
function fakeAudio() {
  const listeners: Record<string, () => void> = {};
  const instance = {
    ready: Promise.resolve(),
    length: 441000,
    duration: 10,
    currentTime: 0,
    playing: false,
    paused: false,
    ended: false,
    loop: false,
    playbackRate: 1,
    volume: 1,
    muted: false,
    on(name: string, listener: () => void) {
      listeners[name] = listener;
      return instance;
    },
    emit: (name: string) => listeners[name]?.(),
    play: vi.fn(() => {
      instance.playing = true;
      instance.paused = false;
    }),
    pause: vi.fn(() => (instance.paused = true)),
    resume: vi.fn(() => (instance.paused = false)),
    seek: vi.fn((time: number) => (instance.currentTime = time)),
    stop: vi.fn(() => (instance.playing = false)),
    dispose: vi.fn(),
    stat: vi.fn(async () => [new Float32Array([-0.5, -0.25]), new Float32Array([0.25, 0.1])]),
  };
  return instance;
}

async function load(options: UseAudioOptions = {}) {
  const src = ref("/a.mp3");
  const scope = effectScope();
  const player = scope.run(() => useAudio(src, options))!;
  await vi.waitFor(() => expect(player.status.value).toBe("ready"));
  return { player, scope, src, instance: open.mock.results.at(-1)!.value };
}

describe("useAudio", () => {
  beforeEach(() => {
    open.mockReset();
    open.mockImplementation(fakeAudio);
  });

  it("plays, pauses and toggles", async () => {
    const onPlay = vi.fn();
    const onPause = vi.fn();
    const { player, scope } = await load({ onPlay, onPause });
    player.play();
    expect(player.playing.value).toBe(true);
    player.toggle();
    expect(player.playing.value).toBe(false);
    expect(onPlay).toHaveBeenCalledOnce();
    expect(onPause).toHaveBeenCalledOnce();
    scope.stop();
  });

  it("keeps a seek inside the file, and starts a loop region", async () => {
    const { player, scope, instance } = await load();
    player.seek(99);
    expect(player.currentTime.value).toBe(10);
    player.loopRegion.value = [2, 4];
    player.seek(8);
    await flushPromises();
    player.play();
    expect(instance.play).toHaveBeenLastCalledWith(
      expect.objectContaining({ at: 2, duration: 2, loop: true }),
    );
    scope.stop();
  });

  it("stops at the end", async () => {
    const onEnded = vi.fn();
    const { player, scope, instance } = await load({ onEnded });
    player.play();
    instance.ended = true;
    instance.emit("ended");
    expect(player.ended.value).toBe(true);
    expect(onEnded).toHaveBeenCalledOnce();
    scope.stop();
  });

  it("pauses the other players, unless not exclusive", async () => {
    const first = await load();
    const second = await load();
    const shared = await load({ exclusive: false });
    first.player.play();
    second.player.play();
    expect(first.player.playing.value).toBe(false);
    shared.player.play();
    expect(second.player.playing.value).toBe(true);
    for (const { scope } of [first, second, shared]) scope.stop();
  });

  it("squares the volume and mutes", async () => {
    const { scope, instance } = await load({ volume: 0.5, muted: true });
    expect(instance.volume).toBe(0.25);
    expect(instance.muted).toBe(true);
    scope.stop();
  });

  it("reads peaks from 0 to 1", async () => {
    const { player, scope } = await load();
    player.loadPeaks();
    await flushPromises();
    expect([...player.peaks.value!]).toEqual([1, 0.5]);
    scope.stop();
  });

  it("gives up only the waveform when the peaks fail", async () => {
    const { player, scope, instance } = await load();
    instance.stat.mockRejectedValueOnce(new Error("no"));
    player.loadPeaks();
    await flushPromises();
    expect(player.peaksFailed.value).toBe(true);
    expect(player.status.value).toBe("ready");
    scope.stop();
  });

  it("releases the old file when the source changes or the scope ends", async () => {
    const { scope, src, instance } = await load();
    src.value = "/b.mp3";
    await vi.waitFor(() => expect(open).toHaveBeenCalledTimes(2));
    expect(instance.dispose).toHaveBeenCalledOnce();
    await flushPromises();
    scope.stop();
    expect(open.mock.results[1]!.value.dispose).toHaveBeenCalledOnce();
  });

  it("reports a file that does not decode", async () => {
    open.mockImplementation(() => ({ ready: Promise.reject(new Error("bad")) }));
    const onError = vi.fn();
    const scope = effectScope();
    const player = scope.run(() => useAudio("/a.mp3", { onError }))!;
    await vi.waitFor(() => expect(player.status.value).toBe("error"));
    expect(onError).toHaveBeenCalledWith(expect.any(Error));
    scope.stop();
  });
});
