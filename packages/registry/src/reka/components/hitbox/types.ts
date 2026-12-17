import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type HitboxSize = "sm" | "default" | "lg";
export type HitboxPosition = "all" | "top" | "bottom" | "start" | "end" | "vertical" | "horizontal";
export type HitboxRadius = "none" | "sm" | "md" | "lg" | "full";

export interface HitboxProps extends PrimitiveProps {
  /** `sm` is 8px, `default` is 12px, `lg` is 16px. Any CSS length works too, such as `18px`. */
  size?: HitboxSize | (string & {});
  /** Which sides grow. `start` and `end` follow the text direction. */
  position?: HitboxPosition;
  /** Corner radius of the extra area. */
  radius?: HitboxRadius;
  /** Shows the extra area with a dashed outline. */
  debug?: boolean;
  class?: HTMLAttributes["class"];
}
