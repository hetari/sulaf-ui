<script setup lang="ts">
import { tryOnMounted, tryOnScopeDispose } from "@vueuse/core";
import { computed, getCurrentInstance, watch } from "vue";

import { useTourContext } from "./context";
import TourStepContent from "./TourStepContent.vue";
import type { TourStepEmits, TourStepProps } from "./types";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<TourStepProps>(), {
  avoidCollisions: true,
  collisionPadding: 0,
  arrowPadding: 0,
  sticky: "partial",
});
const emit = defineEmits<TourStepEmits>();

const root = useTourContext();

const instance = getCurrentInstance();
const step = {
  target: () => props.target,
  required: () => props.required,
  node: () => instance?.proxy?.$el as Node | undefined,
};
tryOnScopeDispose(root.registerStep(step));

const index = computed(() => root.steps.value.indexOf(step));
const active = computed(() => index.value === root.value.value && root.visible.value);

// A step is never active before the root has mounted, so `enter` always comes through here.
watch(active, (now) => (now ? emit("enter") : emit("leave")));
tryOnMounted(root.sortSteps);
</script>

<template>
  <TourStepContent v-if="active" v-bind="{ ...props, ...$attrs }" :index="index">
    <slot :index="index" :total="root.total.value" />
  </TourStepContent>
</template>
