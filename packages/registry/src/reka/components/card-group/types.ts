import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

/** How the cards are arranged. */
export type CardGroupVariant = "isometric" | "fan" | "cascade" | "stack" | "wallet";

export interface CardGroupProps extends PrimitiveProps {
  /**
   * `isometric` piles the cards in a 3D view, `fan` holds them in an arc like a hand of cards,
   * `cascade` steps them diagonally, `stack` piles them straight down, and `wallet` tucks them into
   * a pocket, like business cards.
   */
  variant?: CardGroupVariant;
  /**
   * The child that is on top, counted from `0`. Without it, the last child is on top.
   * Use `v-model:active` to follow or set it.
   */
  active?: number;
  /** A click, `Enter` or `Space` on a card brings it to the top. */
  selectable?: boolean;
  /**
   * How far apart the cards are at rest. It is the distance between two cards in px. `cascade`
   * moves them three quarters of it sideways, and `fan` turns each card a fifth of it in
   * degrees. @preview min=0 max=64 step=2
   */
  gap?: number;
  /** The same as `gap`, when the group is spread. @preview min=0 max=120 step=2 */
  expandedGap?: number;
  /**
   * How far the cards lean back, in degrees. `isometric` only. At `0` the layers have no
   * visible space between them. @preview min=0 max=70 step=1
   */
  tilt?: number;
  /**
   * How far the cards turn on the table, in degrees. `isometric` only. Mirrored in
   * right-to-left layouts. @preview min=-90 max=90 step=1
   */
  rotate?: number;
  /** Keeps the group spread. Use it on touch screens, which have no hover. */
  expanded?: boolean;
  /**
   * Spreads the group, and slides out one card, while the pointer is over it or a card has
   * keyboard focus.
   */
  expandOnHover?: boolean;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

/** The color of a card. */
export type CardGroupCardTone =
  | "default"
  | "chart-1"
  | "chart-2"
  | "chart-3"
  | "chart-4"
  | "chart-5";

export interface CardGroupCardProps extends PrimitiveProps {
  /** Tints the card and its border with a chart color of the theme. */
  tone?: CardGroupCardTone;
  class?: HTMLAttributes["class"];
}

export interface CardGroupContext {
  active: number | undefined;
  selectable: boolean;
  /** The card picked with the keyboard. It takes its place without the jump. */
  instant: number | undefined;
  select: (index: number, instant?: boolean) => void;
  variant: CardGroupVariant;
  expanded: boolean;
  expandOnHover: boolean;
  disableAnimation: boolean;
}
