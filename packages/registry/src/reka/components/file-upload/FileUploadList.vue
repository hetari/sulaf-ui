<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";
import type { HTMLAttributes } from "vue";

import { injectFileUploadContext } from "./context";
import { getFileKey } from "./files";
import { ROW_TRANSITION, setInert } from "./motion";

const props = defineProps<{ class?: HTMLAttributes["class"] }>();

const { files, animated } = injectFileUploadContext();
const items = computed(() => files.value.map((file) => ({ file, key: getFileKey(file) })));
</script>

<template>
  <TransitionGroup
    tag="ul"
    name="file-upload"
    v-bind="ROW_TRANSITION"
    :css="animated"
    data-slot="file-upload-list"
    :class="cn('relative flex flex-col gap-1 empty:hidden', props.class)"
    @before-leave="setInert"
  >
    <slot :items="items" />
  </TransitionGroup>
</template>
