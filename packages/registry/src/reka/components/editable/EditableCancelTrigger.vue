<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { EditableCancelTrigger, useForwardProps } from "reka-ui";

import type { EditableCancelTriggerProps } from "./types";

const props = withDefaults(defineProps<EditableCancelTriggerProps>(), {
  variant: "outline",
  size: "sm",
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "variant", "size", "as", "asChild"));
</script>

<template>
  <EditableCancelTrigger v-bind="forwarded" as-child>
    <Button
      :as="props.as"
      :as-child="props.asChild"
      data-slot="editable-cancel-trigger"
      :variant="props.variant"
      :size="props.size"
      :class="props.class"
    >
      <slot />
    </Button>
  </EditableCancelTrigger>
</template>
