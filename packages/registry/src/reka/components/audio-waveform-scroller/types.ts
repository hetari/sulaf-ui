import type { HTMLAttributes } from "vue";

export interface AudioWaveformScrollerProps {
  /** Seconds of audio in the zoomed view. Use `v-model:zoom`. */
  zoom?: number;
  /**
   * The zoom at the start, when you do not use `v-model:zoom`.
   * @preview min=4 max=32 step=4
   */
  defaultZoom?: number;
  /** The steps that the zoom buttons go through, in seconds. */
  zoomLevels?: number[];
  /** Name of the overview control for screen readers. */
  label?: string;
  /** Extra classes for the outer element. */
  class?: HTMLAttributes["class"];
}

export type AudioWaveformScrollerEmits = {
  /** The seconds in view changed. */
  "update:zoom": [seconds: number];
};
