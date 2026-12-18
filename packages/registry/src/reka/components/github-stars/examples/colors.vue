<script setup lang="ts">
import type {
  GitHubStarsParticlesProps,
  GitHubStarsProps,
} from "@sulaf/registry/reka/components/github-stars";
import type { Color } from "reka-ui";

interface StarColors {
  match?: string | Color;
  pink?: string | Color;
  violet?: string | Color;
  orange?: string | Color;
}

type DemoProps = GitHubStarsProps &
  Omit<GitHubStarsParticlesProps, "particlesColor"> & {
    /** Color of each filled star. */
    starColor?: StarColors;
    /** Particle colors. `match` has none, so it follows its star. */
    particlesColor?: Omit<StarColors, "match">;
    /** @preview min=12 max=48 step=1 */
    starSize?: number;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  value: 3200,
  delay: 0,
  disableAnimation: false,
  starColor: () => ({ match: "#eab308", pink: "#eab308", violet: "#0ea5e9", orange: "#10b981" }),
  particlesColor: () => ({ pink: "#ec4899", violet: "#8b5cf6", orange: "#f97316" }),
  starSize: 32,
  particlesSize: 4,
  particlesCount: 8,
  particlesRadius: 24,
  particlesSpread: 360,
  particlesDuration: 1.2,
  particlesHoldDelay: 0.08,
  particlesDelay: 0,
});

const stars = [
  { id: "match", label: "Match" },
  { id: "pink", label: "Pink" },
  { id: "violet", label: "Violet" },
  { id: "orange", label: "Orange" },
] as const;
</script>

<template>
  <div class="flex flex-wrap justify-center gap-10">
    <!-- A new delay or animation setting only shows on a fresh start, so the preview restarts. -->
    <GitHubStars
      v-for="star in stars"
      :key="`${star.id}-${props.delay}-${props.particlesDelay}-${props.disableAnimation}`"
      :username="props.username"
      :repo="props.repo"
      :value="props.username && props.repo ? undefined : props.value"
      :delay="props.delay"
      :disable-animation="props.disableAnimation"
      :as-child="props.asChild"
      class="flex flex-col items-center gap-3"
    >
      <GitHubStarsParticles
        :particles-color="star.id === 'match' ? undefined : props.particlesColor?.[star.id]"
        :particles-size="props.particlesSize"
        :particles-count="props.particlesCount"
        :particles-radius="props.particlesRadius"
        :particles-spread="props.particlesSpread"
        :particles-duration="props.particlesDuration"
        :particles-hold-delay="props.particlesHoldDelay"
        :particles-delay="props.particlesDelay"
      >
        <GitHubStarsIcon :color="props.starColor?.[star.id]" :size="props.starSize" />
      </GitHubStarsParticles>
      <span class="text-sm text-muted-foreground">{{ star.label }}</span>
    </GitHubStars>
  </div>
</template>
