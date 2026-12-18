<script setup lang="ts">
import type { DataGridColumnsProps } from "./types";

/** Renders the slot for each column on screen. The gaps hold the place of the other columns. */
defineProps<DataGridColumnsProps>();
defineSlots<{ default: (props: { index: number }) => unknown }>();
</script>

<template>
  <template v-for="{ id, index } in columns.start" :key="id"><slot :index="index" /></template>
  <div aria-hidden="true" class="w-(--gap-start) shrink-0" />
  <template v-for="{ id, index } in columns.center" :key="id"><slot :index="index" /></template>
  <div aria-hidden="true" class="w-(--gap-end) shrink-0" />
  <template v-for="{ id, index } in columns.end" :key="id"><slot :index="index" /></template>
</template>
