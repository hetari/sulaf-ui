import type NumberFlow from "@number-flow/vue";
import type { Format } from "@number-flow/vue";
import type { Color, PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

export interface GitHubStarsProps extends PrimitiveProps {
  /** GitHub owner to fetch from. */
  username?: string;
  /** Repository to fetch. */
  repo?: string;
  /** Fixed star count. No fetch. */
  value?: number;
  /** Seconds to wait before the count starts. A fetch always waits at least 0.5 s for input to settle. @preview min=0 max=10 step=0.5 */
  delay?: number;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
  class?: HTMLAttributes["class"];
}

export type UseGitHubStarsProviderOptions = Pick<
  GitHubStarsProps,
  "username" | "repo" | "value" | "delay" | "disableAnimation"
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
  /** `Intl.NumberFormat` locales. */
  locales?: Intl.LocalesArgument;
}

export interface GitHubStarsIconProps {
  /** Color of the filled star: a CSS color string or a Reka UI `Color`. Omit to use the text color. */
  color?: string | Color;
  /** Width and height in px. Omit for 18, or size it with `class`. @preview min=12 max=48 step=1 */
  size?: number;
  class?: HTMLAttributes["class"];
}

export interface GitHubStarsParticlesProps {
  /** CSS color of the particles. Omit to match the star. */
  particlesColor?: string | Color;
  /** Diameter in px. @preview min=0 max=5 step=1 */
  particlesSize?: number;
  /** Number of particles. @preview min=0 max=10 step=1 */
  particlesCount?: number;
  /** Travel distance in px. */
  particlesRadius?: number;
  /** Arc in degrees. */
  particlesSpread?: number;
  /** Seconds each spark flies. @preview min=0.1 max=3 step=0.1 */
  particlesDuration?: number;
  /** Seconds between sparks. @preview min=0 max=0.5 step=0.01 */
  particlesHoldDelay?: number;
  /** Seconds before the burst. The particles are hidden until then. @preview min=0 max=10 step=0.5 */
  particlesDelay?: number;
  class?: HTMLAttributes["class"];
}
