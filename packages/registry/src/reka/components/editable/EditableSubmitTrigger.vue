<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { EditableSubmitTrigger, useForwardProps } from "reka-ui";

import type { EditableSubmitTriggerProps } from "./types";

const props = withDefaults(defineProps<EditableSubmitTriggerProps>(), {
  variant: "default",
  size: "sm",
});
const forwarded = useForwardProps(reactiveOmit(props, "class", "variant", "size", "as", "asChild"));
</script>

<template>
  <EditableSubmitTrigger v-bind="forwarded" as-child>
    <Button
      :as="props.as"
      :as-child="props.asChild"
      data-slot="editable-submit-trigger"
      :variant="props.variant"
      :size="props.size"
      :class="props.class"
    >
      <slot />
    </Button>
  </EditableSubmitTrigger>
</template>
