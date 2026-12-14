<script lang="ts" setup>
import { useGithub } from "@sulaf/registry/shared/hooks/use-github";

import { siteConfig } from "~/lib/siteConfig";

const { stars } = useGithub({ repo: siteConfig.repo });

const revealStars = shallowRef(false);
onNuxtReady(() => {
  revealStars.value = true;
});

const starCount = computed(() => (revealStars.value ? stars.value : null));
</script>

<template>
  <Button class="h-8 shadow-none" size="sm" variant="ghost" as-child>
    <NuxtLink :to="siteConfig.links.github" rel="noreferrer" target="_blank" external>
      <span class="sr-only">GitHub</span>
      <GitHubStars :value="starCount ?? undefined" class="inline-flex items-center gap-1.5">
        <GitHubStarsLogo class="size-4" />
        <GitHubStarsNumber
          v-if="starCount != null"
          class="text-xs text-muted-foreground tabular-nums"
        />
        <Skeleton v-else class="h-4 w-8" />
      </GitHubStars>
    </NuxtLink>
  </Button>
</template>
