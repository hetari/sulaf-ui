<script setup lang="ts">
import type { HitboxProps } from "@sulaf/registry/reka/components/hitbox";

const props = withDefaults(defineProps<HitboxProps>(), { asChild: true, debug: true });
</script>

<template>
  <Hitbox v-bind="props">
    <Checkbox />
  </Hitbox>
</template>
