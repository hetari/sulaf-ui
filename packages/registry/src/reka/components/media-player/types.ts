import type { HlsSource } from "@videojs/hlsjs-video";
import type { VideoPlayerStore } from "@videojs/html";
import type { VimeoSource } from "@videojs/vimeo-video";
import type { YouTubeSource } from "@videojs/youtube-video";
import type { Direction, PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

/**
 * The Video.js store behind a player. It comes from the package root, because the `store` type of
 * `VideoPlayerElement` is `any` in Video.js 10.9.
 */
export type MediaPlayerStore = VideoPlayerStore;
/** A frozen copy of the store state. It changes on every update. */
export type MediaPlayerState = MediaPlayerStore["state"];

/** The kind of source. It picks the Video.js media element that plays it. */
export type MediaPlayerSourceKind = "file" | "hls" | "youtube" | "vimeo";

/**
 * The look of the player. These follow the Video.js skins:
 * `default` is a floating frosted bar, `neutral` is a flat bar along the bottom edge,
 * and `minimal` is a bare progress bar with the controls on a soft fade.
 */
export type MediaPlayerVariant = "default" | "neutral" | "minimal";

type ClassProp = { class?: HTMLAttributes["class"] };

export interface MediaPlayerProps extends PrimitiveProps, ClassProp {
  /** Reading direction. Defaults to the `ConfigProvider` direction. */
  dir?: Direction;
  /** Name of the player for screen readers. */
  label?: string;
  /** The look of the player. */
  variant?: MediaPlayerVariant;
  /** Turn the built-in keyboard shortcuts off, to set your own with `MediaPlayerHotkey`. */
  hotkeys?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
}

export type MediaPlayerEmits = {
  /** Playback started. */
  play: [];
  /** Playback paused. */
  pause: [];
  /** The media reached the end. */
  ended: [];
  /** The media failed to play. */
  error: [error: { code: number; message: string }];
  /** Fullscreen turned on or off. */
  fullscreenChange: [fullscreen: boolean];
};

/**
 * The structured source of Video.js. Next to `src` it holds the engine options: hls.js settings,
 * DRM, YouTube player parameters and Vimeo embed parameters. A plain file has no engine.
 */
export type MediaPlayerSource = HlsSource | YouTubeSource | VimeoSource;

/**
 * Props shared by the video and the audio. Any other attribute, property or event of the
 * Video.js media element (`controlslist`, `disablepictureinpicture`, `@loadedmetadata`, ...)
 * falls through to the element too.
 */
export interface MediaPlayerMediaProps extends ClassProp {
  /** A file, HLS, YouTube or Vimeo address. */
  src?: string;
  /** Engine options, such as hls.js settings, DRM or YouTube and Vimeo parameters. */
  source?: MediaPlayerSource;
  /** Starts playback on its own. Browsers need `muted`. */
  autoplay?: boolean;
  /** Restarts at the end. */
  loop?: boolean;
  /** Starts without sound. */
  muted?: boolean;
  /** How much to load before playback. */
  preload?: "none" | "metadata" | "auto";
  /** CORS mode. Needed for captions from another origin. */
  crossorigin?: "anonymous" | "use-credentials";
}

export interface MediaPlayerVideoProps extends MediaPlayerMediaProps {
  /** The kind of source. It is read from `src` when you leave it out. */
  kind?: MediaPlayerSourceKind;
  /** Image shown before playback. */
  poster?: string;
  /** An image shown behind the poster while it loads, such as a tiny blurred copy. */
  placeholder?: string;
  /** Play inline on iOS instead of fullscreen. */
  playsinline?: boolean;
}

export type MediaPlayerAudioProps = MediaPlayerMediaProps;

export interface MediaPlayerControlsProps extends PrimitiveProps, ClassProp {
  /** Hide the controls while playing, after a short time without activity. */
  autoHide?: boolean;
}

export interface MediaPlayerButtonProps extends ClassProp {
  /** Name for screen readers and the tooltip. */
  label?: string;
  disabled?: boolean;
}

export interface MediaPlayerSeekButtonProps extends MediaPlayerButtonProps {
  /** Seconds to jump. A negative number jumps back. */
  seconds?: number;
}

export interface MediaPlayerSeekProps extends ClassProp {
  /** Name for screen readers. */
  label?: string;
  disabled?: boolean;
}

export interface MediaPlayerVolumeProps extends ClassProp {
  /** Name of the mute button. */
  label?: string;
  disabled?: boolean;
}

export interface MediaPlayerTimeProps extends PrimitiveProps, ClassProp {
  /** `remaining` shows the time left before the duration. */
  mode?: "elapsed" | "remaining";
}

export interface MediaPlayerSettingsProps extends ClassProp {
  /** Name of the settings button. */
  label?: string;
  /** Speeds in the menu. Defaults to the speeds of the player. */
  speeds?: number[];
}

export interface MediaPlayerOverlayProps extends PrimitiveProps, ClassProp {}

export interface MediaPlayerQualityProps extends ClassProp {
  /** Name of the quality button. */
  label?: string;
}

export interface MediaPlayerBigPlayProps extends ClassProp {
  /** Name of the button for screen readers. */
  label?: string;
}
