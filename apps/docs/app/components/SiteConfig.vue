<script setup lang="ts">
import { GalleryHorizontalIcon } from "@lucide/vue";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

import { NAVIGATION } from "~/lib/navigation";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();

const { config } = useConfig();
const route = useRoute();

function toggleLayout() {
  // The home page keeps its column, so only its header changes.
  if (route.path === NAVIGATION.home.href) {
    config.value.homeHeader = config.value.homeHeader === "contained" ? "full" : "contained";
    return;
  }
  const newLayout = config.value.layout === "fixed" ? "full" : "fixed";
  config.value.layout = newLayout;
}
</script>

<template>
  <Button
    variant="ghost"
    size="icon"
    :class="cn('size-8 rounded-[14px]', props.class)"
    title="Toggle layout"
    @click="toggleLayout()"
  >
    <span class="sr-only">Toggle layout</span>
    <GalleryHorizontalIcon />
  </Button>
</template>
