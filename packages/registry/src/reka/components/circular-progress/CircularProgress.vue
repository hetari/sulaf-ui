<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { ProgressRoot, useForwardPropsEmits } from "reka-ui";
import { toRef } from "vue";

import { provideCircularProgressContext } from "./context";
import type { CircularProgressEmits, CircularProgressProps } from "./types";

const props = withDefaults(defineProps<CircularProgressProps>(), { size: 48, thickness: 4 });
const emits = defineEmits<CircularProgressEmits>();
const forwarded = useForwardPropsEmits(reactiveOmit(props, "class", "size", "thickness"), emits);

provideCircularProgressContext({
  size: toRef(props, "size"),
  thickness: toRef(props, "thickness"),
});
</script>

<template>
  <ProgressRoot
    v-slot="{ modelValue }"
    v-bind="forwarded"
    data-slot="circular-progress"
    :class="cn('relative inline-flex shrink-0 items-center justify-center', props.class)"
    :style="{ width: `${props.size}px`, height: `${props.size}px` }"
  >
    <slot :model-value="modelValue" />
  </ProgressRoot>
</template>
