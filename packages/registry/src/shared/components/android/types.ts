import type { HTMLAttributes } from "vue";

export type AndroidProps = {
  /** Image URL of a screenshot. It fills the screen and is cropped to fit. */
  src?: string;
  /** Video URL of a screen recording. It plays muted, in a loop. Wins over `src`. */
  videoSrc?: string;
  /** Text that describes the screenshot or recording. Leave it empty for decoration. */
  alt?: string;
  /** Stops the recording from playing by itself, and shows the video controls. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};
