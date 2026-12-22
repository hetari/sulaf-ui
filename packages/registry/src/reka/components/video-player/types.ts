import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { HlsSource } from "@videojs/hlsjs-video";
import type { VideoPlayerStore as VideoJsStore } from "@videojs/html";
import type { VimeoSource } from "@videojs/vimeo-video";
import type { YouTubeSource } from "@videojs/youtube-video";
import type {
  Direction,
  DropdownMenuContentEmits,
  DropdownMenuContentProps,
  DropdownMenuRootEmits,
  DropdownMenuRootProps,
  PrimitiveProps,
  SliderRootEmits,
  SliderRootProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

/**
 * The Video.js store behind a player. It comes from the package root, because the `store` type of
 * `VideoPlayerElement` is `any` in Video.js 10.9.
 */
export type VideoPlayerStore = VideoJsStore;
/** A frozen copy of the store state. It changes on every update. */
export type VideoPlayerState = VideoPlayerStore["state"];

/** The kind of source. It picks the Video.js media element that plays it. */
export type VideoPlayerSourceKind = "file" | "hls" | "youtube" | "vimeo";

/**
 * The look of the player. These follow the Video.js skins:
 * `default` is a floating frosted bar, `neutral` is a flat bar along the bottom edge,
 * and `minimal` is a bare progress bar with the controls on a soft fade.
 */
export type VideoPlayerVariant = "default" | "neutral" | "minimal";

type ClassProp = { class?: HTMLAttributes["class"] };

/**
 * Props of the `<video>` or engine element. Any other attribute, property or event of the
 * Video.js media element (`controlslist`, `disablepictureinpicture`, `@loadedmetadata`, ...)
 * falls through to the element too.
 */
export interface VideoPlayerMediaProps {
  /** A file, HLS, YouTube or Vimeo address. */
  src?: string;
  /** Engine options, such as hls.js settings, DRM or YouTube and Vimeo parameters. */
  source?: VideoPlayerSource;
  /** Starts playback on its own. Browsers need `muted`. */
  autoplay?: boolean;
  /** Restarts at the end. */
  loop?: boolean;
  /** Starts without sound. It is on with `autoplay`, because browsers block sound there. */
  muted?: boolean;
  /** How much to load before playback. */
  preload?: "none" | "metadata" | "auto";
  /** CORS mode. Needed for captions from another origin. */
  crossorigin?: "anonymous" | "use-credentials";
}

export interface VideoPlayerSourceProps extends VideoPlayerMediaProps {
  /** The kind of source. It is read from `src` when you leave it out. */
  kind?: VideoPlayerSourceKind;
  /** Image shown before playback. */
  poster?: string;
  /** An image shown behind the poster while it loads, such as a tiny blurred copy. */
  placeholder?: string;
  /** Play inline on iOS instead of fullscreen. */
  playsinline?: boolean;
}

/** Props of `VideoPlayerVideo`. */
export interface VideoPlayerVideoProps extends VideoPlayerSourceProps, ClassProp {}

/** The video props here are for the default layout. With your own parts, set them on `VideoPlayerVideo`. */
export interface VideoPlayerProps extends VideoPlayerSourceProps, PrimitiveProps, ClassProp {
  /** Reading direction. Defaults to the `ConfigProvider` direction. */
  dir?: Direction;
  /** Name of the player for screen readers. */
  label?: string;
  /** The look of the player. */
  variant?: VideoPlayerVariant;
  /** Turn the built-in keyboard shortcuts off, to set your own with `VideoHotkey`. */
  hotkeys?: boolean;
  /** Storage key for the volume and the muted state. `false` remembers nothing. */
  remember?: string | false;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
}

export type VideoPlayerEmits = {
  /** Playback started. */
  play: [];
  /** Playback paused. */
  pause: [];
  /** The video reached the end. */
  ended: [];
  /** The video failed to play. */
  error: [error: { code: number; message: string }];
  /** Fullscreen turned on or off. */
  fullscreenChange: [fullscreen: boolean];
};

/**
 * The structured source of Video.js. Next to `src` it holds the engine options: hls.js settings,
 * DRM, YouTube player parameters and Vimeo embed parameters. A plain file has no engine.
 */
export type VideoPlayerSource = HlsSource | YouTubeSource | VimeoSource;

/** Props of `VideoPlayerControls`. */
export interface VideoPlayerControlsProps extends PrimitiveProps, ClassProp {
  /** Hide the controls while playing, after a short time without activity. */
  autoHide?: boolean;
}

/** Props that every button of the player takes. */
export interface VideoPlayerButtonProps extends PrimitiveProps, ClassProp {
  /**
   * The element or component the button renders as.
   * @default "button"
   */
  as?: PrimitiveProps["as"];
  /** Name for screen readers and the tooltip. */
  label?: string;
  /** Turns the button off. */
  disabled?: boolean;
  /** Variant of the shadcn-vue `Button`. */
  variant?: ButtonVariants["variant"];
  /** Size of the shadcn-vue `Button`. */
  size?: ButtonVariants["size"];
}

/** Props of `VideoPlayerSeekButton`. */
export interface VideoPlayerSeekButtonProps extends VideoPlayerButtonProps {
  /** Seconds to jump. A negative number jumps back. */
  seconds?: number;
}

/**
 * Slider props of Reka `SliderRoot`. The player owns the value, the range and the orientation,
 * and the root element of the part stays as it is.
 */
type SliderProps = Omit<
  SliderRootProps,
  "modelValue" | "defaultValue" | "min" | "max" | "orientation" | "as" | "asChild"
>;

// The seek bar draws its own segments and knob, which cannot run the other way.
/** Props of `VideoPlayerSeek`. */
export interface VideoPlayerSeekProps extends Omit<SliderProps, "inverted">, ClassProp {
  /** Name for screen readers. */
  label?: string;
}

/** Props of `VideoPlayerVolume`. */
export interface VideoPlayerVolumeProps extends SliderProps, ClassProp {
  /** Name of the mute button. */
  label?: string;
  /** Name of the volume slider. */
  sliderLabel?: string;
}

/** Events of the seek and volume sliders. */
export type VideoPlayerSliderEmits = SliderRootEmits;

/** Props of `VideoPlayerTime`. */
export interface VideoPlayerTimeProps extends PrimitiveProps, ClassProp {
  /** `remaining` shows the time left before the duration. */
  mode?: "elapsed" | "remaining";
}

/**
 * Props of a player menu: those of the Reka menu and of its content (`as` and `asChild` go to the
 * content), and the look of the button that opens it.
 */
export interface VideoPlayerMenuProps
  extends DropdownMenuRootProps, DropdownMenuContentProps, ClassProp {
  /** Name of the button that opens the menu. */
  label?: string;
  /** Turns the button off. */
  disabled?: boolean;
  /** Variant of the shadcn-vue `Button`. */
  variant?: ButtonVariants["variant"];
  /** Size of the shadcn-vue `Button`. */
  size?: ButtonVariants["size"];
}

/** Events of a player menu and of its content. */
export type VideoPlayerMenuEmits = DropdownMenuRootEmits & DropdownMenuContentEmits;

/** Props of `VideoPlayerSettings`. */
export interface VideoPlayerSettingsProps extends VideoPlayerMenuProps {
  /** Speeds in the menu. */
  speeds?: number[];
}

/** Props of the overlays: feedback, loading and error. */
export interface VideoPlayerOverlayProps extends PrimitiveProps, ClassProp {}

/** Props of `VideoPlayerBigPlay`. */
export type VideoPlayerBigPlayProps = VideoPlayerButtonProps;

/** One chapter, as Video.js reads it from `<track kind="chapters">`. */
export type VideoPlayerChapter = { startTime: number; endTime: number; text: string };

/** What to show on screen after a key or a click, for `VideoPlayerFeedback`. */
export type VideoPlayerNotice =
  | { type: "pulse"; paused: boolean }
  | { type: "seek"; seconds: number }
  | { type: "pill"; text: string };

/** The named actions a hotkey can run. They match the actions of the Video.js hotkey element. */
export type VideoPlayerAction =
  | "togglePaused"
  | "toggleMuted"
  | "toggleFullscreen"
  | "toggleSubtitles"
  | "togglePictureInPicture"
  | "seekStep"
  | "volumeStep"
  | "seekToPercent"
  | "speedUp"
  | "speedDown";
