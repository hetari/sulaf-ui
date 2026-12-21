import type { BadgeVariants } from "@sulaf/ui/components/ui/badge";
import type { Color, PrimitiveProps } from "reka-ui";
import type { ComputedRef, HTMLAttributes } from "vue";

// Comment each prop and event: the docs and the MCP server read them from here.
export interface AnnouncementProps extends PrimitiveProps {
  /** The look. `banner` is a square strip across the full width. The others are pills from the shadcn-vue Badge. */
  variant?: BadgeVariants["variant"] | "banner";
  /** Shows the announcement. Use with `v-model:open`. */
  open?: boolean;
  /** Shows a moving field of ASCII characters behind the content. */
  ascii?: boolean;
  /** Color of the light that runs round the pill: a CSS color or a Reka UI `Color`. A banner has no light. */
  beamColor?: string | Color;
  /** Stops the light, the rolling tag and the ASCII field. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

export type AnnouncementEmits = {
  /** The close button was pressed. */
  "update:open": [open: boolean];
};

export type AnnouncementPartProps = PrimitiveProps & { class?: HTMLAttributes["class"] };

export interface AnnouncementTagProps extends AnnouncementPartProps {
  /** The look of the tag, from the shadcn-vue Badge. */
  variant?: BadgeVariants["variant"];
  /** What a press does, such as `Read`. The tag rolls to it on hover and keyboard focus. */
  action?: string;
}

export interface AnnouncementCloseProps extends AnnouncementPartProps {
  /** Name of the button for screen readers. */
  label?: string;
}

export type AnnouncementAsciiProps = {
  /** Height of one character cell, in pixels. @preview min=6 max=24 */
  cellSize?: number;
  /** Characters from the faintest to the brightest. Start with a space. */
  glyphs?: string;
  /** Lights up the characters around the pointer. */
  interactive?: boolean;
  class?: HTMLAttributes["class"];
};

export type AnnouncementContext = {
  disableAnimation: ComputedRef<boolean>;
  close: () => void;
};

export type AnnouncementArrowProps = AnnouncementPartProps;
export type AnnouncementContentProps = AnnouncementPartProps;
export type AnnouncementDescriptionProps = AnnouncementPartProps;
export type AnnouncementMediaProps = AnnouncementPartProps;
export type AnnouncementTitleProps = AnnouncementPartProps;
