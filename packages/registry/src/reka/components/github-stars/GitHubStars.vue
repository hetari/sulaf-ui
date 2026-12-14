<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { Primitive, useForwardProps } from "reka-ui";

import type { GitHubStarsProps } from "./types";
import { useGitHubStarsProvider } from "./useGitHubStars";

const props = withDefaults(defineProps<GitHubStarsProps>(), {
  delay: 0,
  as: "div",
});
const forwarded = useForwardProps(
  reactiveOmit(props, "class", "username", "repo", "value", "delay"),
);

const { isLoading } = useGitHubStarsProvider(() => ({
  username: props.username,
  repo: props.repo,
  value: props.value,
  delay: props.delay,
}));
</script>

<template>
  <Primitive
    v-bind="forwarded"
    data-slot="github-stars"
    :class="cn(props.class)"
    :aria-busy="isLoading || undefined"
  >
    <slot />
  </Primitive>
</template>
