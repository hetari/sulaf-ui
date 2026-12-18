<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { EditableCancelTrigger } from "reka-ui";

import { injectEditableContext } from "./context";
import { TRIGGER_ENTER } from "./motion";
import type { EditableCancelTriggerProps } from "./types";

const props = withDefaults(defineProps<EditableCancelTriggerProps>(), {
  variant: "outline",
  size: "sm",
});

const { animated } = injectEditableContext();
</script>

<template>
  <EditableCancelTrigger as-child>
    <Button
      v-bind="props"
      data-slot="editable-cancel-trigger"
      :class="cn(animated && TRIGGER_ENTER, props.class)"
    >
      <slot />
    </Button>
  </EditableCancelTrigger>
</template>
