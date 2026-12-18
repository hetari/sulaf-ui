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
defineSlots<{
  /** The parts, or your own layout. */
  default?: () => unknown;
}>();
const forwarded = useForwardProps(
  reactiveOmit(props, "class", "username", "repo", "value", "delay", "disableAnimation"),
);

const { isLoading } = useGitHubStarsProvider(() => ({
  username: props.username,
  repo: props.repo,
  value: props.value,
  delay: props.delay,
  disableAnimation: props.disableAnimation,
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
