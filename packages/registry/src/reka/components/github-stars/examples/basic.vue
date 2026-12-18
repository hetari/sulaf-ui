<script setup lang="ts">
import type {
  GitHubStarsNumberProps,
  GitHubStarsParticlesProps,
  GitHubStarsProps,
} from "@sulaf/registry/reka/components/github-stars";
import type { Color } from "reka-ui";

type DemoProps = GitHubStarsProps &
  GitHubStarsNumberProps &
  GitHubStarsParticlesProps & {
    /** CSS color of the filled star. */
    starColor?: string | Color;
    /** @preview min=12 max=48 step=1 */
    starSize?: number;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  value: 3200,
  delay: 0,
  disableAnimation: false,
  starColor: "#eab308",
  starSize: 18,
  format: () => ({ notation: "compact", maximumFractionDigits: 1 }),
  locales: "en",
  particlesSize: 4,
  particlesCount: 6,
  particlesRadius: 30,
  particlesSpread: 360,
  particlesDuration: 0.8,
  particlesHoldDelay: 0.05,
  particlesDelay: 0,
});
</script>

<template>
  <!-- A new delay or animation setting only shows on a fresh start, so the preview restarts. -->
  <GitHubStars
    :key="`${props.delay}-${props.particlesDelay}-${props.disableAnimation}`"
    :username="props.username"
    :repo="props.repo"
    :value="props.username && props.repo ? undefined : props.value"
    :delay="props.delay"
    :disable-animation="props.disableAnimation"
    :as-child="props.asChild"
    class="flex items-center gap-2"
  >
    <GitHubStarsLogo class="size-6 text-muted-foreground" />
    <div class="flex items-center gap-1 rounded-full bg-muted/60 px-3 py-1">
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
      >
        <GitHubStarsIcon :color="props.starColor" :size="props.starSize" />
      </GitHubStarsParticles>
    </div>
  </GitHubStars>
</template>
