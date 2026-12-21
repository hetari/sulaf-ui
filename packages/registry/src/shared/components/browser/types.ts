import type { HTMLAttributes } from "vue";

export type BrowserProps = {
  /** The URL in the address bar. It is text only, not a link. */
  url?: string;
  /** `default` shows back, forward, share and new tab icons. `simple` hides them. The icons are decoration. */
  mode?: "default" | "simple";
  /** Width of the screen divided by its height. @preview min=0.75 max=2.4 step=0.05 */
  ratio?: number;
  /** A screenshot to fill the screen. */
  src?: string;
  /** A screen recording to fill the screen, muted and looping. It wins over `src`. */
  videoSrc?: string;
  /** What the screenshot or recording shows, for screen readers. */
  alt?: string;
  /** Stops the recording from playing by itself, and shows its controls. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
};
