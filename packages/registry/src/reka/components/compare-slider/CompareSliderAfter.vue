<script setup lang="ts">
import CompareSliderPanel from "./CompareSliderPanel.vue";
import type { CompareSliderAfterProps } from "./types";

const props = defineProps<CompareSliderAfterProps>();
</script>

<template>
  <CompareSliderPanel v-bind="props" side="after">
    <slot />
  </CompareSliderPanel>
</template>
