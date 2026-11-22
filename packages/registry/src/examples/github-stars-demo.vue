<script setup lang="ts">
import {
  GitHubStars,
  GitHubStarsIcon,
  GitHubStarsLogo,
  GitHubStarsNumber,
  GitHubStarsParticles,
  numberFormatters,
} from "../components/github-stars";
</script>

<template>
  <GitHubStars :value="3200" :formatter="numberFormatters.stars" class="flex items-center gap-2">
    <GitHubStarsLogo class="size-6 text-muted-foreground" />
    <div class="flex items-center gap-1 rounded-lg bg-muted px-2 py-1">
      <GitHubStarsNumber class="font-medium text-muted-foreground tabular-nums" />
      <GitHubStarsParticles class="text-yellow-500">
        <GitHubStarsIcon color="var(--color-yellow-500)" />
      </GitHubStarsParticles>
    </div>
  </GitHubStars>
</template>
