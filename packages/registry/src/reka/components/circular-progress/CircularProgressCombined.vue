<script setup lang="ts">
import { reactiveOmit } from "@vueuse/core";
import { useForwardPropsEmits } from "reka-ui";

import CircularProgress from "./CircularProgress.vue";
import CircularProgressIndicator from "./CircularProgressIndicator.vue";
import CircularProgressRange from "./CircularProgressRange.vue";
import CircularProgressTrack from "./CircularProgressTrack.vue";
import type { CircularProgressCombinedProps, CircularProgressEmits } from "./types";

const props = defineProps<CircularProgressCombinedProps>();
const emits = defineEmits<CircularProgressEmits>();
const forwarded = useForwardPropsEmits(reactiveOmit(props, "trackClass", "rangeClass"), emits);
</script>

<template>
  <CircularProgress v-slot="{ modelValue }" v-bind="forwarded">
    <CircularProgressIndicator>
      <CircularProgressTrack :class="trackClass" />
      <CircularProgressRange :class="rangeClass" />
    </CircularProgressIndicator>
    <slot :model-value="modelValue" />
  </CircularProgress>
</template>
