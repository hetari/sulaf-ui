import type { Easing } from "motion-v";
import type {
  AccordionContentProps,
  AccordionItemProps,
  AccordionRootEmits,
  AccordionRootProps,
  PrimitiveProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

export type ShowMoreAnimation = {
  /** Seconds the height change takes. Default `0.35`. */
  duration?: number;
  /** Motion easing. Default `"easeInOut"`. */
  ease?: Easing;
};

export interface ShowMoreProps extends AccordionRootProps {
  /** Lines to show while collapsed. */
  threshold?: number;
  /** Fade out the bottom of collapsed content. */
  fade?: boolean;
  /** Height animation. */
  animation?: ShowMoreAnimation;
  class?: HTMLAttributes["class"];
}

export type ShowMoreEmits = AccordionRootEmits;

export interface ShowMoreItemProps extends AccordionItemProps {
  class?: HTMLAttributes["class"];
}

// `forceMount` is left out: without it, the collapsed preview is not rendered.
export type ShowMoreContentProps = Omit<AccordionContentProps, "forceMount"> & {
  class?: HTMLAttributes["class"];
};

export interface ShowMoreButtonProps extends PrimitiveProps {
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";
  class?: HTMLAttributes["class"];
}

export type ShowMoreRootContext = {
  threshold: number;
  fade: boolean;
  animation?: ShowMoreAnimation;
};

export type ShowMoreItemContext = {
  value: string;
  isTruncated: boolean;
};
