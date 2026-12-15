<script setup lang="ts">
import CompareSliderPanel from "./CompareSliderPanel.vue";
import type { CompareSliderAfterProps } from "./types";

const props = withDefaults(defineProps<CompareSliderAfterProps>(), { as: "div" });
</script>

<template>
  <CompareSliderPanel v-bind="props" side="after">
    <slot />
  </CompareSliderPanel>
</template>
