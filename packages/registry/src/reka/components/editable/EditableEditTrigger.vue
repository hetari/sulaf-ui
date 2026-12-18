<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { cn } from "@sulaf/ui/lib/utils";
import { EditableEditTrigger } from "reka-ui";

import { injectEditableContext } from "./context";
import { TRIGGER_ENTER } from "./motion";
import type { EditableEditTriggerProps } from "./types";

const props = withDefaults(defineProps<EditableEditTriggerProps>(), {
  variant: "ghost",
  size: "sm",
});

const { animated } = injectEditableContext();
</script>

<template>
  <EditableEditTrigger as-child>
    <Button
      v-bind="props"
      data-slot="editable-edit-trigger"
      :class="cn(animated && TRIGGER_ENTER, props.class)"
    >
      <slot />
    </Button>
  </EditableEditTrigger>
</template>
