import type {
  AccordionContentProps,
  AccordionItemProps,
  AccordionRootEmits,
  AccordionRootProps,
  PrimitiveProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

export interface ShowMoreProps extends AccordionRootProps {
  /** Lines to show while collapsed. */
  threshold?: number;
  /** Fade out the bottom of collapsed content. */
  fade?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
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
  /** Button style. */
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  /** Button size. */
  size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";
  class?: HTMLAttributes["class"];
}

export type ShowMoreRootContext = {
  threshold: number;
  fade: boolean;
  disableAnimation: boolean;
};

export type ShowMoreItemContext = {
  isTruncated: boolean;
};
