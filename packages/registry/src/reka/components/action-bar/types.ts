import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type {
  PrimitiveProps,
  ToolbarButtonProps,
  ToolbarRootProps,
  ToolbarSeparatorProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

export type ActionBarSide = "top" | "bottom";
export type ActionBarAlign = "start" | "center" | "end";

export interface ActionBarProps extends ToolbarRootProps {
  /** Shows the bar. Use with `v-model:open`. */
  open?: boolean;
  /** Edge of the viewport the bar sits on. */
  side?: ActionBarSide;
  /** Position along that edge. */
  align?: ActionBarAlign;
  /** Space between the bar and the edge, in px. @preview min=0 max=64 step=1 */
  sideOffset?: number;
  /** Space from the start or end of the edge, in px. Not used with `center`. @preview min=0 max=64 step=1 */
  alignOffset?: number;
  /** Element or selector the bar moves to. Default: `ConfigProvider` `teleportTo`, or `body`. */
  to?: string | HTMLElement;
  /** Renders the bar where you write it. */
  disablePortal?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

export type ActionBarEmits = {
  /** An item, the close button, or `Escape` closed it. */
  "update:open": [open: boolean];
  /** Call `event.preventDefault()` to keep the bar open. */
  escapeKeyDown: [event: KeyboardEvent];
};

export interface ActionBarSelectionProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export interface ActionBarGroupProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export interface ActionBarItemProps extends ToolbarButtonProps {
  /** Skips the item in keyboard movement. */
  disabled?: ToolbarButtonProps["disabled"];
  /** Style of the button. */
  variant?: ButtonVariants["variant"];
  /** Size of the button. */
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
}

export type ActionBarItemEmits = {
  /** Fires on click. Call `event.preventDefault()` to keep the bar open. */
  select: [event: MouseEvent];
};

export interface ActionBarCloseProps extends ToolbarButtonProps {
  /** Turns the button off. */
  disabled?: ToolbarButtonProps["disabled"];
  /** Style of the button. */
  variant?: ButtonVariants["variant"];
  /** Size of the button. */
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
}

export interface ActionBarSeparatorProps extends ToolbarSeparatorProps {
  class?: HTMLAttributes["class"];
}
