import type { MediaPlayerSourceKind } from "./types";

const FILE_EXTENSIONS = ["mp4", "webm", "mov", "ogv", "ogg", "mp3", "m4a", "wav", "aac", "flac"];
const YOUTUBE_HOSTS = ["youtube.com", "youtube-nocookie.com", "youtu.be"];

const isHost = (host: string, domain: string) => host === domain || host.endsWith(`.${domain}`);

// Only for relative addresses, so they are read like absolute ones.
const RELATIVE_BASE = "http://relative.invalid";

function parseUrl(src: string) {
  try {
    return new URL(src, RELATIVE_BASE);
  } catch {
    return null;
  }
}

/** Reads the kind of source from its address. Anything unknown is a file. */
export function resolveSourceKind(src: string | undefined): MediaPlayerSourceKind {
  if (!src) return "file";
  const url = parseUrl(src);
  if (!url) return "file";

  const path = url.pathname.toLowerCase();
  // A direct file on a video site plays as a file.
  if (FILE_EXTENSIONS.some((extension) => path.endsWith(`.${extension}`))) return "file";
  if (path.endsWith(".m3u8")) return "hls";
  if (YOUTUBE_HOSTS.some((domain) => isHost(url.hostname, domain))) return "youtube";
  if (isHost(url.hostname, "vimeo.com")) return "vimeo";
  return "file";
}

/** The element that plays each kind of video. */
export const VIDEO_TAGS: Record<MediaPlayerSourceKind, string> = {
  file: "video",
  hls: "hlsjs-video",
  youtube: "youtube-video",
  vimeo: "vimeo-video",
};

/**
 * Registers the player and its container. The container comes first: a player that is defined
 * before it attaches without a container, and Video.js warns about that.
 */
export async function loadPlayer(): Promise<void> {
  await import("@videojs/html/ui/container");
  await import("@videojs/html/video/player");
}

/** Registers the element for a kind. Each one loads on its own, only when used. */
export function loadMedia(kind: MediaPlayerSourceKind): Promise<unknown> {
  switch (kind) {
    // hls.js plays MPEG-TS and CMAF segments. The smaller `hls-video` plays CMAF only.
    case "hls":
      return import("@videojs/html/media/hlsjs-video");
    case "youtube":
      return import("@videojs/html/media/youtube-video");
    case "vimeo":
      return import("@videojs/html/media/vimeo-video");
    default:
      return Promise.resolve();
  }
}
