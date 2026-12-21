<script setup lang="ts">
import type { TimerProps } from "@sulaf/registry/reka/components/timer";

const props = withDefaults(defineProps<TimerProps>(), {
  duration: undefined,
  // Two days and five hours from now.
  until: () => Date.now() + 190_800_000,
  units: () => ["days", "hours", "minutes", "seconds"],
});
</script>

<template>
  <Timer v-slot="{ completed }" v-bind="props">
    <p class="text-sm text-muted-foreground">
      {{ completed ? "The sale has ended" : "Sale ends in" }}
    </p>
    <TimerDisplay class="gap-2 text-2xl">
      <div
        v-for="unit in props.units"
        :key="unit"
        class="flex min-w-16 flex-col items-center rounded-xl bg-muted/60 p-2"
      >
        <TimerUnit :unit="unit" />
        <span class="text-xs font-normal text-muted-foreground capitalize">{{ unit }}</span>
      </div>
    </TimerDisplay>
  </Timer>
</template>
