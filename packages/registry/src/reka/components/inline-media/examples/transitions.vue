<script setup lang="ts">
const transitions = ["blur", "fade", "slide", "flip"] as const;
</script>

<template>
  <ul class="flex flex-wrap justify-center gap-6">
    <li
      v-for="transition in transitions"
      :key="transition"
      class="flex flex-col items-center gap-2"
    >
      <InlineMedia
        v-slot="{ item }"
        :items="['🌱', '🌿', '🌳']"
        :transition="transition"
        :interval="1800"
        variant="tile"
        class="text-6xl"
      >
        {{ item }}
      </InlineMedia>
      <span class="text-muted-foreground text-sm">{{ transition }}</span>
    </li>
  </ul>
</template>
