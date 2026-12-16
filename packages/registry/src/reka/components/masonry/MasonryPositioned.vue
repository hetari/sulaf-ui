<script setup lang="ts">
import { toRef } from "vue";

import { provideMasonryItemContext } from "./context";

const props = defineProps<{
  index: number;
  left?: number;
  top?: number;
  hidden: boolean;
}>();

// The item inside reads its place here, so it needs no props for it.
provideMasonryItemContext({
  index: toRef(props, "index"),
  left: toRef(props, "left"),
  top: toRef(props, "top"),
  hidden: toRef(props, "hidden"),
});
</script>

<template>
  <slot />
</template>
