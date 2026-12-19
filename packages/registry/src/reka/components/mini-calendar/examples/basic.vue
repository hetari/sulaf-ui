<script setup lang="ts">
import type { MiniCalendarProps } from "@sulaf/registry/reka/components/mini-calendar";

const props = withDefaults(defineProps<MiniCalendarProps>(), { days: 7, disabled: false });
</script>

<template>
  <MiniCalendar v-bind="props" />
</template>
