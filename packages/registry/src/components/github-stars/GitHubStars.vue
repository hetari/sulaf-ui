<script setup lang="ts">
import { Primitive } from "reka-ui";

import type { GitHubStarsProps } from "./types";
import { useGitHubStarsProvider } from "./useGitHubStars";

const props = withDefaults(defineProps<GitHubStarsProps>(), {
  delay: 0,
  asChild: false,
});

const { isLoading } = useGitHubStarsProvider(() => ({
  username: props.username,
  repo: props.repo,
  value: props.value,
  delay: props.delay,
}));
</script>

<template>
  <Primitive
    as="div"
    data-slot="github-stars"
    :as-child="props.asChild"
    :aria-busy="isLoading || undefined"
  >
    <slot />
  </Primitive>
</template>
