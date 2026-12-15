<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { EditableEditTrigger, useForwardProps } from "reka-ui";

import type { EditableEditTriggerProps } from "./types";

const props = withDefaults(defineProps<EditableEditTriggerProps>(), {
  variant: "ghost",
  size: "sm",
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "variant", "size", "as", "asChild"));
</script>

<template>
  <EditableEditTrigger v-bind="forwarded" as-child>
    <Button
      :as="props.as"
      :as-child="props.asChild"
      data-slot="editable-edit-trigger"
      :variant="props.variant"
      :size="props.size"
      :class="props.class"
    >
      <slot />
    </Button>
  </EditableEditTrigger>
</template>
