<script setup lang="ts">
import { X } from "@lucide/vue";
import type { HitboxProps } from "@sulaf/registry/reka/components/hitbox";

const props = withDefaults(defineProps<HitboxProps>(), {
  asChild: true,
  debug: true,
  radius: "full",
});
</script>

<template>
  <Hitbox v-bind="props">
    <Button size="icon-sm" variant="outline" aria-label="Close"><X /></Button>
  </Hitbox>
</template>
