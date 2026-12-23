import type { SliderRootEmits, SliderRootProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

import type { AudioRegion } from "../audio-player";

export interface AudioWaveformProps {
  /** Name of the seek control for screen readers. */
  label?: string;
  /** Turns seeking off. */
  disabled?: boolean;
  /** Set the height here, such as `h-24`. */
  class?: HTMLAttributes["class"];
}

export interface AudioWaveformBarsProps {
  /** Loudness from 0 to 1, from the start of the audio to the end. */
  peaks: ArrayLike<number>;
  /** How much of the waveform is played, from 0 to 1. */
  progress?: number;
  /** Extra classes for the bars. */
  class?: HTMLAttributes["class"];
}

// The player owns the range. Time runs from left to right in one row.
export interface AudioWaveformLoopProps extends Omit<
  SliderRootProps,
  "modelValue" | "defaultValue" | "min" | "max" | "dir" | "orientation" | "inverted" | "asChild"
> {
  /** The part that repeats, as `[start, end]` in seconds, or `null` for no loop. */
  modelValue?: AudioRegion | null;
  /** The region at the start, when you do not use `v-model`. */
  defaultValue?: AudioRegion | null;
  /** Name of the start handle for screen readers. */
  startLabel?: string;
  /** Name of the end handle for screen readers. */
  endLabel?: string;
  /** Extra classes for the loop layer. */
  class?: HTMLAttributes["class"];
}

export type AudioWaveformLoopEmits = {
  /** The part that repeats changed. */
  "update:modelValue": [region: AudioRegion | null];
  /** You let go of a handle, with the start and end in seconds. */
  valueCommit: SliderRootEmits["valueCommit"];
};
