import type { HTMLAttributes } from "vue";

export type ImageEffectPixelProps = {
  /** Address of the picture. */
  src: string;
  /** What the picture shows. Pass `""` for decoration. */
  alt: string;
  /** Size of a block in the first step, in CSS pixels. */
  blockSize?: number;
  /** How many steps lead from the large blocks to the sharp picture. */
  steps?: number;
  /** Time of the whole effect, in milliseconds. */
  duration?: number;
  /** Part of the picture that must be on screen before the effect starts, from `0` to `1`. */
  threshold?: number;
  /** Plays the effect the first time only. With `false`, it plays again after the picture left the screen. */
  once?: boolean;
  /** Shows the sharp picture at once. Reduced motion does the same. */
  disableAnimation?: boolean;
  /** Classes of the frame around the picture. */
  class?: HTMLAttributes["class"];
};

export type ImageEffectPixelEmits = {
  /** The picture has become sharp. */
  complete: [];
};
