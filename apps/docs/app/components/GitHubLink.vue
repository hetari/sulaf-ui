<script lang="ts" setup>
import { siteConfig } from "~/lib/siteConfig";

const { stars, isRepoError } = useRepoStars();

const revealStars = shallowRef(false);
onNuxtReady(() => {
  revealStars.value = true;
});

const starCount = computed(() => (revealStars.value ? stars.value : null));
</script>

<template>
  <Button class="h-8 rounded-[14px] shadow-none" size="sm" variant="ghost" as-child>
    <NuxtLink :to="siteConfig.links.github" rel="noreferrer" target="_blank" external>
      <span class="sr-only">GitHub</span>
      <GitHubStars :value="starCount ?? undefined" class="inline-flex items-center gap-1.5">
        <GitHubStarsLogo class="size-4" />
        <GitHubStarsNumber
          v-if="starCount != null"
          class="text-xs text-muted-foreground tabular-nums"
        />
        <Skeleton v-else-if="!isRepoError" class="h-4 w-8" />
      </GitHubStars>
    </NuxtLink>
  </Button>
</template>
