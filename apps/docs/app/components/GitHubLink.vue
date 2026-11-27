<script lang="ts" setup>
import {
  GitHubStars,
  GitHubStarsIcon,
  GitHubStarsLogo,
  GitHubStarsNumber,
  GitHubStarsParticles,
  numberFormatters,
} from "@sulaf/registry/components/github-stars";
import { useGitHubStars } from "@sulaf/registry/lib/useGitHubStars";

import { siteConfig } from "~/lib/siteConfig";

const { github } = siteConfig;
const { stars } = useGitHubStars({ apiUrl: github.apiUrl });
</script>

<template>
  <Button as-child class="h-8 shadow-none" size="sm" variant="ghost">
    <GitHubStars
      :username="github.owner"
      :repo="github.repo"
      :value="stars ?? undefined"
      :formatter="numberFormatters.stars"
      class="inline-flex items-center"
    >
      <NuxtLink
        :to="github.url"
        rel="noreferrer"
        target="_blank"
        prefetch-on="interaction"
        class="inline-flex items-center gap-1.5"
      >
        <span class="sr-only">GitHub</span>
        <GitHubStarsLogo class="size-4 text-foreground" />
        <span class="flex items-center gap-1 text-xs text-muted-foreground">
          <GitHubStarsNumber class="tabular-nums" />
          <!-- <GitHubStarsParticles class="text-yellow-500">
            <GitHubStarsIcon color="var(--color-yellow-500)" />
          </GitHubStarsParticles> -->
        </span>
      </NuxtLink>
    </GitHubStars>
  </Button>
</template>
