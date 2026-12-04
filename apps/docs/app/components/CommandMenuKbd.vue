<script setup lang="ts">
import { Kbd } from "@sulaf/ui/components/ui/kbd";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();
</script>

<template>
  <Kbd :class="cn('border border-border bg-background px-1 text-[0.7rem]', props.class)">
    <slot />
  </Kbd>
</template>
