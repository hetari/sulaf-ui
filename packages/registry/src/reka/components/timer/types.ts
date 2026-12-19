import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

/** A unit of time that the timer can show. */
export type TimerUnitName = "days" | "hours" | "minutes" | "seconds" | "milliseconds";

export type TimerProps = PrimitiveProps & {
  /** Counts down from this many milliseconds. Without `duration` and `until`, it counts up. */
  duration?: number;
  /** Counts down to this date. It runs by itself, so the buttons do nothing. */
  until?: Date | number | string;
  /** Starts on mount, and again when `duration` changes. */
  autoStart?: boolean;
  /** The units to count in. The largest one takes the rest of the time. */
  units?: TimerUnitName[];
  class?: HTMLAttributes["class"];
};

export type TimerEmits = {
  /** The timer started or resumed. The value is the time already counted, in milliseconds. */
  start: [elapsed: number];
  /** The timer paused. The value is the time counted, in milliseconds. */
  pause: [elapsed: number];
  /** The timer went back to the start. */
  reset: [];
  /** A countdown reached zero. */
  complete: [];
};

/** What the default slot of `Timer` gets. */
export type TimerState = {
  /** The number that each unit shows. */
  values: Record<TimerUnitName, number>;
  /** Time counted since the start, in milliseconds. */
  elapsed: number;
  /** True while the time moves. */
  running: boolean;
  /** True when a countdown is at zero. */
  completed: boolean;
  start: () => void;
  pause: () => void;
  reset: () => void;
};

export type TimerDisplayProps = PrimitiveProps & {
  /** The text between two units. Milliseconds always follow a dot. */
  separator?: string;
  class?: HTMLAttributes["class"];
};

export type TimerUnitProps = PrimitiveProps & {
  /** The unit to show. */
  unit: TimerUnitName;
  class?: HTMLAttributes["class"];
};

export type TimerButtonProps = PrimitiveProps & {
  /** What a click does. */
  action: "start" | "pause" | "reset";
  /** The look of the button. Without it, `reset` is `ghost` and the others are `outline`. */
  variant?: ButtonVariants["variant"];
  /** The size of the button. */
  size?: ButtonVariants["size"];
  class?: HTMLAttributes["class"];
};
