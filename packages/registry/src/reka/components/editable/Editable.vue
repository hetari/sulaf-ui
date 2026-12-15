<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { EditableRoot, useForwardPropsEmits } from "reka-ui";

import type { EditableEmits, EditableProps } from "./types";

const props = defineProps<EditableProps>();
const emits = defineEmits<EditableEmits>();

const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);
</script>

<template>
  <EditableRoot
    v-slot="slotProps"
    v-bind="forwarded"
    data-slot="editable"
    :class="cn('flex w-full flex-col gap-2', props.class)"
  >
    <slot v-bind="slotProps" />
  </EditableRoot>
</template>
