<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { EditableEditTrigger } from "reka-ui";

import type { EditableEditTriggerProps } from "./types";

const props = withDefaults(defineProps<EditableEditTriggerProps>(), {
  variant: "ghost",
  size: "sm",
});
</script>

<template>
  <EditableEditTrigger as-child>
    <Button v-bind="props" data-slot="editable-edit-trigger">
      <slot />
    </Button>
  </EditableEditTrigger>
</template>
