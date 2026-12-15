<script setup lang="ts">
import CompareSliderPanel from "./CompareSliderPanel.vue";
import type { CompareSliderBeforeProps } from "./types";

const props = withDefaults(defineProps<CompareSliderBeforeProps>(), { as: "div" });
</script>

<template>
  <CompareSliderPanel v-bind="props" side="before">
    <slot />
  </CompareSliderPanel>
</template>
