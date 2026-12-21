import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export type CreditCardNetwork = "visa" | "mastercard" | "amex" | "discover";

export type CreditCardVariant = "brand" | "theme";

export type CreditCardLabels = {
  /** Heading over the cardholder's name. */
  name?: string;
  /** Heading over the expiry date. */
  expiry?: string;
  /** Heading over the security code. */
  cvc?: string;
  /** Name of the flip button, for screen readers. */
  flip?: string;
};

export interface CreditCardProps extends Pick<PrimitiveProps, "as"> {
  /** Card number. Spaces and dashes are ignored, and missing digits show as dots. */
  number?: string;
  /** Cardholder's name. */
  name?: string;
  /** Expiry date, as you want it shown, such as `12/29`. */
  expiry?: string;
  /** Security code on the back. */
  cvc?: string;
  /** Network mark. Read from the first digits of `number` if you leave it out. */
  network?: CreditCardNetwork;
  /** `brand` uses the colors of the network. `theme` uses your primary color. */
  variant?: CreditCardVariant;
  /** Hides every digit of the number except the last four. */
  masked?: boolean;
  /** Shows the back. Use with `v-model:flipped`. */
  flipped?: boolean;
  /** Shows the back at start, when you do not use `v-model:flipped`. */
  defaultFlipped?: boolean;
  /** Lets the user turn the card over with a click, `Enter` or `Space`. */
  flippable?: boolean;
  /** Your own words for the headings and the flip button. */
  labels?: CreditCardLabels;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

export type CreditCardEmits = {
  /** The card was turned over. */
  "update:flipped": [flipped: boolean];
};
