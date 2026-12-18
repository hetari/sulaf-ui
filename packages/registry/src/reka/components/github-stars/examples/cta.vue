<script setup lang="ts">
import type {
  GitHubStarsParticlesProps,
  GitHubStarsProps,
} from "@sulaf/registry/reka/components/github-stars";
import type { Color } from "reka-ui";

type DemoProps = GitHubStarsProps &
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
  particlesSize: 3,
  particlesCount: 5,
  particlesRadius: 14,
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
    class="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2"
  >
    <span class="text-sm font-semibold">Star on GitHub</span>
    <GitHubStarsParticles
      :particles-color="props.particlesColor"
      :particles-size="props.particlesSize"
      :particles-count="props.particlesCount"
      :particles-radius="props.particlesRadius"
      :particles-spread="props.particlesSpread"
      :particles-duration="props.particlesDuration"
      :particles-hold-delay="props.particlesHoldDelay"
      :particles-delay="props.particlesDelay"
      class="overflow-visible"
    >
      <GitHubStarsIcon :color="props.starColor" :size="props.starSize" />
    </GitHubStarsParticles>
  </GitHubStars>
</template>
