import type { BadgeVariants } from "@sulaf/ui/components/ui/badge";
import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { PrimitiveProps } from "reka-ui";
import type { ComputedRef, HTMLAttributes } from "vue";

// Comment each prop and event: the docs and the MCP server read them from here.
/** Props of `Announcement`. */
export interface AnnouncementProps extends PrimitiveProps {
  /** The look. `banner` is a square strip across the full width. The others are pills from the shadcn-vue Badge. */
  variant?: BadgeVariants["variant"] | "banner";
  /** Shows the announcement. Use with `v-model:open`. */
  open?: boolean;
  /** Shows a moving field of ASCII characters behind the content. Off with `asChild`: add `AnnouncementAscii` yourself. */
  ascii?: boolean;
  /** Stops the rolling tag, the arrow nudge and the ASCII field. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

/** Events of `Announcement`. */
export type AnnouncementEmits = {
  /** The close button was pressed. */
  "update:open": [open: boolean];
};

/** Props that every part shares. */
export type AnnouncementPartProps = PrimitiveProps & { class?: HTMLAttributes["class"] };

/**
 * Props of `AnnouncementTag`. It has no `asChild`: the tag holds two spans of its own, so there is
 * no single child of yours that could take its place.
 */
export interface AnnouncementTagProps extends Omit<AnnouncementPartProps, "asChild"> {
  /** The look of the tag, from the shadcn-vue Badge. */
  variant?: BadgeVariants["variant"];
  /** What a press does, such as `Read`. The tag rolls to it on hover and keyboard focus. */
  action?: string;
}

/** Props of `AnnouncementClose`. */
export interface AnnouncementCloseProps extends AnnouncementPartProps {
  /** The look of the button, from the shadcn-vue Button. */
  variant?: ButtonVariants["variant"];
  /** The size of the button, from the shadcn-vue Button. */
  size?: ButtonVariants["size"];
  /** Name of the button for screen readers. */
  label?: string;
}

/** Props of `AnnouncementAscii`. */
export type AnnouncementAsciiProps = {
  /** Height of one character cell, in pixels. @preview min=6 max=24 */
  cellSize?: number;
  /** Characters from the faintest to the brightest. Start with a space. */
  glyphs?: string;
  /** Lights up the characters around the pointer. */
  interactive?: boolean;
  class?: HTMLAttributes["class"];
};

/** One frame of the ASCII field. */
export type AsciiFrame = {
  /** Size of the surface, in pixels. */
  width: number;
  height: number;
  /** Seconds since the start. */
  time: number;
  /** Puts the form near the left edge, for right-to-left text. */
  mirrored: boolean;
  /** Pointer position in pixels, or `null`. */
  pointer: { x: number; y: number } | null;
};

/** What `Announcement` shares with its parts. */
export type AnnouncementContext = {
  disableAnimation: ComputedRef<boolean>;
  /** Takes the event of the control, to move focus off an announcement that leaves. */
  close: (event?: Event) => void;
};

/** Props of `AnnouncementArrow`. */
export type AnnouncementArrowProps = AnnouncementPartProps;
/** Props of `AnnouncementContent`. */
export type AnnouncementContentProps = AnnouncementPartProps;
/** Props of `AnnouncementDescription`. */
export type AnnouncementDescriptionProps = AnnouncementPartProps;
/** Props of `AnnouncementMedia`. */
export type AnnouncementMediaProps = AnnouncementPartProps;
/** Props of `AnnouncementTitle`. */
export type AnnouncementTitleProps = AnnouncementPartProps;
