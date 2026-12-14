import type NumberFlow from "@number-flow/vue";
import type { Format } from "@number-flow/vue";
import type { Color, PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export interface GitHubStarsProps extends PrimitiveProps {
  username?: string;
  repo?: string;
  value?: number;
  /** Seconds to wait before the count starts. @preview min=0 max=10 step=0.5 */
  delay?: number;
  class?: HTMLAttributes["class"];
}

export type UseGitHubStarsProviderOptions = Pick<
  GitHubStarsProps,
  "username" | "repo" | "value" | "delay"
>;

/** Every NumberFlow prop and event. The count and the two props below are set by the component. */
type NumberFlowProps = Omit<
  InstanceType<typeof NumberFlow>["$props"],
  "value" | "format" | "locales"
>;

// `@vue-ignore` keeps these as attributes, so NumberFlow gets them and keeps its own defaults.
export interface GitHubStarsNumberProps extends /* @vue-ignore */ NumberFlowProps {
  /** `Intl.NumberFormat` options. Defaults to GitHub style: 3200 → 3.2k */
  format?: Format;
  locales?: Intl.LocalesArgument;
}

export interface GitHubStarsIconProps {
  /** CSS color of the filled star. Omit to use the text color. */
  color?: string | Color;
  /** Width and height in px. Omit for 18, or size it with `class`. @preview min=12 max=48 step=1 */
  size?: number;
  /** Seconds to wait before the star fills. @preview min=0 max=10 step=0.5 */
  delay?: number;
  /** Seconds the star takes to fill. @preview min=0.1 max=3 step=0.1 */
  duration?: number;
  class?: HTMLAttributes["class"];
}

export interface GitHubStarsParticlesProps {
  /** CSS color of the particles. Omit to match the star. */
  particlesColor?: string | Color;
  /** Diameter in px. @preview min=0 max=5 step=1 */
  particlesSize?: number;
  /** @preview min=0 max=10 step=1 */
  particlesCount?: number;
  /** Travel distance in px. */
  particlesRadius?: number;
  /** Arc in degrees. */
  particlesSpread?: number;
  /** Seconds each spark flies. @preview min=0.1 max=3 step=0.1 */
  particlesDuration?: number;
  /** Seconds between sparks. @preview min=0 max=0.5 step=0.01 */
  particlesHoldDelay?: number;
  /** Seconds to wait before the burst. @preview min=0 max=10 step=0.5 */
  particlesDelay?: number;
  /** Which spark leaves first: the first one, the last one, or any. */
  particlesOrder?: "first" | "last" | "random";
  /** Take color, size, radius, delay and duration from `GitHubStarsIcon`. */
  particlesInherit?: boolean;
}
