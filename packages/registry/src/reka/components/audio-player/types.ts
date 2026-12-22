import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type {
  PrimitiveProps,
  SelectRootEmits,
  SelectRootProps,
  SliderRootEmits,
  SliderRootProps,
} from "reka-ui";
import type { HTMLAttributes, MaybeRefOrGetter } from "vue";

type ClassProp = {
  /** Extra classes for the outer element. */
  class?: HTMLAttributes["class"];
};

/** A file address, or the file itself. */
export type AudioSource = string | URL | Blob | ArrayBuffer;

/** `idle` until the player is on screen, then `loading`, then `ready` or `error`. */
export type AudioStatus = "idle" | "loading" | "ready" | "error";

/** A named point in the audio. The seek bar draws a tick at each one. */
export interface AudioMarker {
  /** Where it starts, in seconds. */
  start: number;
  title: string;
}

/** A part of the audio that repeats, as `[start, end]` in seconds. */
export type AudioRegion = [start: number, end: number];

export interface AudioPlayerProps extends PrimitiveProps, ClassProp {
  /** The audio file. Another origin must allow it with CORS, since the file is read and decoded. */
  src?: AudioSource;
  /** Name of the track. The default layout shows it. */
  title?: string;
  /** Second line under the title, such as the artist or the show. */
  description?: string;
  /** Cover image. Without it, the default layout has none. */
  cover?: string;
  /** Start again at the end. */
  loop?: boolean;
  /** The speed, where `1` is normal. Use `v-model:rate`. The pitch stays the same. */
  rate?: number;
  /** The speed at the start, when you do not use `v-model:rate`. */
  defaultRate?: number;
  /** Pause every other audio player on the page when this one plays. */
  exclusive?: boolean;
  /** Keep the speed after a reload. For long listening, such as courses and podcasts. */
  rememberRate?: boolean;
  /** Name of the player for screen readers. Defaults to the title. */
  label?: string;
  /** Turns off the motion of the player and of the parts inside it. */
  disableAnimation?: boolean;
}

export type AudioPlayerEmits = {
  /** The speed changed. */
  "update:rate": [rate: number];
  /** Playback started. */
  play: [];
  /** Playback paused. */
  pause: [];
  /** The audio reached the end. */
  ended: [];
  /** The file did not load or decode. */
  error: [error: Error];
  /** The file is decoded and ready, with its length in seconds. */
  ready: [duration: number];
};

export interface AudioPlayerCoverProps extends ClassProp {
  /** Image address. Defaults to the `cover` of the player. */
  src?: string;
  /** Text for screen readers. Leave it empty when the title says the same. */
  alt?: string;
}

// No `asChild`: the button draws its own icons.
export interface AudioPlayerPlayProps extends Pick<PrimitiveProps, "as">, ClassProp {
  /** Name for screen readers. Defaults to `Play`, `Pause` or `Replay`. */
  label?: string;
  /** Turns the button off. It is also off until the file is ready. */
  disabled?: boolean;
  /** Look of the button. */
  variant?: ButtonVariants["variant"];
  /** Size of the button. */
  size?: ButtonVariants["size"];
}

// The player owns the value and the range. Time runs from left to right in one row.
export interface AudioPlayerSeekProps
  extends
    Omit<
      SliderRootProps,
      "modelValue" | "defaultValue" | "min" | "max" | "dir" | "orientation" | "inverted" | "asChild"
    >,
    ClassProp {
  /** Name for screen readers. */
  label?: string;
}

export type AudioPlayerSeekEmits = {
  /** The slider moved, with the time in seconds. */
  "update:modelValue": SliderRootEmits["update:modelValue"];
  /** You let go of the slider, with the time in seconds. */
  valueCommit: SliderRootEmits["valueCommit"];
};

export interface AudioPlayerVolumeProps extends ClassProp {
  /** Name of the volume slider for screen readers. */
  label?: string;
  /** Turns off the mute button and the slider. */
  disabled?: boolean;
}

export interface AudioPlayerHoverProps {
  /** Where the pointer is on the bar, from 0 to 1, or `null` when it is away. */
  fraction: number | null;
}

export interface AudioPlayerTimeProps extends PrimitiveProps, ClassProp {
  /** What to show: the time played, the time left, the length, or `0:12 / 1:30`. */
  mode?: "elapsed" | "remaining" | "duration" | "both";
}

// The value is the speed of the player, so the list has no value of its own.
export interface AudioPlayerSpeedProps
  extends Omit<SelectRootProps, "modelValue" | "defaultValue" | "multiple" | "by">, ClassProp {
  /** The speeds in the list. */
  speeds?: number[];
  /** Name of the list for screen readers. */
  label?: string;
}

export type AudioPlayerSpeedEmits = {
  /** The list of speeds opened or closed. */
  "update:open": SelectRootEmits["update:open"];
};

export interface UseAudioOptions {
  /** Load only while this is true, such as while the player is on screen. */
  enabled?: MaybeRefOrGetter<boolean>;
  /** Start again at the end. */
  loop?: MaybeRefOrGetter<boolean | undefined>;
  /** The speed, where `1` is normal. */
  rate?: MaybeRefOrGetter<number>;
  /** Pause the other players when this one plays. On by default. */
  exclusive?: MaybeRefOrGetter<boolean | undefined>;
  /** The place of the volume slider, from 0 to 1. Loudness follows its square. */
  volume?: MaybeRefOrGetter<number>;
  /** Plays without sound. */
  muted?: MaybeRefOrGetter<boolean>;
  /** Playback started. */
  onPlay?: () => void;
  /** Playback paused. */
  onPause?: () => void;
  /** The audio reached the end. */
  onEnded?: () => void;
  /** The file is decoded, with its length in seconds. */
  onReady?: (duration: number) => void;
  /** The file did not load or decode. */
  onError?: (error: Error) => void;
}
