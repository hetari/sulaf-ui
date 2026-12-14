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
    /** Seconds to wait before the star fills. @preview min=0 max=10 step=0.5 */
    starDelay?: number;
    /** Seconds the star takes to fill. @preview min=0.1 max=3 step=0.1 */
    starDuration?: number;
  };

const props = withDefaults(defineProps<DemoProps>(), {
  username: undefined,
  repo: undefined,
  value: 3200,
  delay: 0,
  asChild: false,
  starColor: () => ({ match: "#eab308", pink: "#eab308", violet: "#0ea5e9", orange: "#10b981" }),
  particlesColor: () => ({ pink: "#ec4899", violet: "#8b5cf6", orange: "#f97316" }),
  starSize: 32,
  starDelay: 0,
  starDuration: 0.9,
  particlesSize: 4,
  particlesCount: 8,
  particlesRadius: 24,
  particlesSpread: 360,
  particlesDuration: 1.2,
  particlesHoldDelay: 0.08,
  particlesDelay: 0,
  particlesOrder: "random",
  particlesInherit: false,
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
    <!-- A new delay only shows on a fresh start, so the preview restarts. -->
    <GitHubStars
      v-for="star in stars"
      :key="`${star.id}-${props.delay}-${props.starDelay}-${props.particlesDelay}-${props.particlesInherit}`"
      :username="props.username"
      :repo="props.repo"
      :value="props.username && props.repo ? undefined : props.value"
      :delay="props.delay"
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
        :particles-order="props.particlesOrder"
        :particles-inherit="props.particlesInherit"
      >
        <GitHubStarsIcon
          :color="props.starColor?.[star.id]"
          :size="props.starSize"
          :delay="props.starDelay"
          :duration="props.starDuration"
        />
      </GitHubStarsParticles>
      <span class="text-sm text-muted-foreground">{{ star.label }}</span>
    </GitHubStars>
  </div>
</template>
