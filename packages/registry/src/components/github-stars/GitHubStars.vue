<script setup lang="ts">
import { motion } from "motion-v";
import { computed } from "vue";

import type { NumberFormatter } from "../sliding-number";
import { useGitHubStarsProvider } from "./useGitHubStars";

const props = withDefaults(
  defineProps<{
    username?: string;
    repo?: string;
    value?: number;
    delay?: number;
    asChild?: boolean;
    formatter?: NumberFormatter;
  }>(),
  { delay: 0, asChild: false, formatter: undefined },
);

const { isLoading } = useGitHubStarsProvider(() => ({
  username: props.username,
  repo: props.repo,
  value: props.value,
  delay: props.delay,
  formatter: props.formatter,
}));

const busy = computed(() => isLoading.value);
</script>

<template>
  <motion.div :aria-busy="busy || undefined">
    <slot />
  </motion.div>
</template>
