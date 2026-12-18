import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type SpeedDialSide = "top" | "right" | "bottom" | "left";
export type SpeedDialActivationMode = "click" | "hover";

export interface SpeedDialProps extends PrimitiveProps {
  /** Open state. Use with `v-model:open`. */
  open?: boolean;
  /** Open state at start, when you do not use `v-model:open`. */
  defaultOpen?: boolean;
  /** Where the actions open, relative to the trigger. */
  side?: SpeedDialSide;
  /** Open on click, or when the pointer is over the dial. */
  activationMode?: SpeedDialActivationMode;
  /** Milliseconds before a hover opens the dial. @preview min=0 max=1000 step=50 */
  delay?: number;
  /** Stops the dial from opening. */
  disabled?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

export type SpeedDialEmits = {
  /** The open state changed. */
  "update:open": [open: boolean];
};

export interface SpeedDialTriggerProps extends PrimitiveProps {
  /** Button style. */
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  /** Button size. */
  size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";
  /** Disables only the trigger. */
  disabled?: boolean;
  class?: HTMLAttributes["class"];
}

export interface SpeedDialContentProps extends PrimitiveProps {
  /** Space between the trigger and the first action, in px. @preview min=0 max=32 step=1 */
  offset?: number;
  /** Space between the actions, in px. @preview min=0 max=32 step=1 */
  gap?: number;
  /** Milliseconds between one action and the next when the dial opens. Closing takes half. @preview min=0 max=200 step=5 */
  stagger?: number;
  class?: HTMLAttributes["class"];
}

export interface SpeedDialItemProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export interface SpeedDialActionProps extends PrimitiveProps {
  /** Button style. */
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  /** Button size. */
  size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";
  /** Disables only the action. */
  disabled?: boolean;
  class?: HTMLAttributes["class"];
}

export type SpeedDialActionEmits = {
  /** Fires on click. Call `event.preventDefault()` to keep the dial open. */
  select: [event: MouseEvent];
};

export interface SpeedDialLabelProps extends PrimitiveProps {
  class?: HTMLAttributes["class"];
}

export type SpeedDialRootContext = {
  open: boolean;
  side: SpeedDialSide;
  disabled: boolean;
  disableAnimation: boolean;
  contentId: string;
  setOpen: (open: boolean) => void;
};

export type SpeedDialItemContext = {
  labelId: string;
  hasLabel: boolean;
};
