<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { EditableRoot, useForwardPropsEmits } from "reka-ui";
import { computed, shallowRef } from "vue";

import { provideEditableContext } from "./context";
import type { EditableEmits, EditableProps } from "./types";

const props = defineProps<EditableProps>();
const emits = defineEmits<EditableEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class", "disableAnimation"), emits);

const hasSwitched = shallowRef(false);

provideEditableContext({
  animated: computed(() => hasSwitched.value && !props.disableAnimation),
});
</script>

<template>
  <EditableRoot
    v-slot="slotProps"
    v-bind="forwarded"
    data-slot="editable"
    :class="cn('flex w-full flex-col gap-2', props.class)"
    @update:state="hasSwitched = true"
  >
    <slot v-bind="slotProps" />
  </EditableRoot>
</template>
