<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { EditableSubmitTrigger } from "reka-ui";

import { injectEditableContext } from "./context";
import { TRIGGER_ENTER } from "./motion";
import type { EditableSubmitTriggerProps } from "./types";

const props = withDefaults(defineProps<EditableSubmitTriggerProps>(), {
  variant: "default",
  size: "sm",
});

const { animated } = injectEditableContext();
</script>

<template>
  <EditableSubmitTrigger as-child>
    <Button
      v-bind="props"
      data-slot="editable-submit-trigger"
      :class="cn(animated && TRIGGER_ENTER, props.class)"
    >
      <slot />
    </Button>
  </EditableSubmitTrigger>
</template>
