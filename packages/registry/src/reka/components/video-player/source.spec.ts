import { describe, expect, it } from "vitest";

import { resolveSourceKind } from "./source";

describe("resolveSourceKind", () => {
  it.each([
    [undefined, "file"],
    ["https://example.com/a.mp4?token=1", "file"],
    ["/videos/A.MP4", "file"],
    ["https://example.com/live.m3u8", "hls"],
    ["https://www.youtube.com/watch?v=abc", "youtube"],
    ["https://youtu.be/abc", "youtube"],
    ["https://www.youtube-nocookie.com/embed/abc", "youtube"],
    ["https://vimeo.com/1084537", "vimeo"],
    ["https://notyoutube.com/watch", "file"],
    ["https://vimeo.com/clip.webm", "file"],
    ["http://[bad", "file"],
  ])("reads %s as %s", (src, kind) => {
    expect(resolveSourceKind(src)).toBe(kind);
  });
});
