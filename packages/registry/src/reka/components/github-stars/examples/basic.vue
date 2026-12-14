<script setup lang="ts">
import type {
  GitHubStarsNumberProps,
  GitHubStarsParticlesProps,
  GitHubStarsProps,
} from "@sulaf/registry/reka/components/github-stars";
import type { Color } from "reka-ui";

interface StarProps {
  /** CSS color of the filled star. */
  starColor?: string | Color;
  /** @preview min=12 max=48 step=1 */
  starSize?: number;
  /** Seconds to wait before the star fills. @preview min=0 max=10 step=0.5 */
  starDelay?: number;
  /** Seconds the star takes to fill. @preview min=0.1 max=3 step=0.1 */
  starDuration?: number;
}

type DemoProps = GitHubStarsProps & GitHubStarsNumberProps & GitHubStarsParticlesProps & StarProps;

const props = withDefaults(defineProps<DemoProps>(), {
  username: undefined,
  repo: undefined,
  value: 3200,
  delay: 0,
  asChild: false,
  starColor: "#eab308",
  starSize: 18,
  starDelay: 0,
  starDuration: 0.9,
  format: () => ({ notation: "compact", maximumFractionDigits: 1 }),
  locales: "en",
  particlesSize: 4,
  particlesCount: 6,
  particlesRadius: 30,
  particlesSpread: 360,
  particlesDuration: 0.8,
  particlesHoldDelay: 0.05,
  particlesDelay: 0,
  particlesOrder: "random",
  particlesInherit: false,
  particlesColor: undefined,
});
</script>

<template>
  <!-- A new delay only shows on a fresh start, so the preview restarts. -->
  <GitHubStars
    :key="`${props.delay}-${props.starDelay}-${props.particlesDelay}-${props.particlesInherit}`"
    :username="props.username"
    :repo="props.repo"
    :value="props.username && props.repo ? undefined : props.value"
    :delay="props.delay"
    :as-child="props.asChild"
    class="flex items-center gap-2"
  >
    <GitHubStarsLogo class="size-6 text-muted-foreground" />
    <div class="flex items-center gap-1 rounded-lg bg-muted px-2 py-1">
      <GitHubStarsNumber
        :format="props.format"
        :locales="props.locales"
        class="font-medium text-muted-foreground tabular-nums"
      />
      <GitHubStarsParticles
        :particles-color="props.particlesColor"
        :particles-size="props.particlesSize"
        :particles-count="props.particlesCount"
        :particles-radius="props.particlesRadius"
        :particles-spread="props.particlesSpread"
        :particles-duration="props.particlesDuration"
        :particles-hold-delay="props.particlesHoldDelay"
        :particles-delay="props.particlesDelay"
        :particles-order="props.particlesOrder"
        :particles-inherit="props.particlesInherit"
      >
        <GitHubStarsIcon
          :color="props.starColor"
          :size="props.starSize"
          :delay="props.starDelay"
          :duration="props.starDuration"
        />
      </GitHubStarsParticles>
    </div>
  </GitHubStars>
</template>
