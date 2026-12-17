<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { EditableCancelTrigger } from "reka-ui";

import type { EditableCancelTriggerProps } from "./types";

const props = withDefaults(defineProps<EditableCancelTriggerProps>(), {
  variant: "outline",
  size: "sm",
});
</script>

<template>
  <EditableCancelTrigger as-child>
    <Button v-bind="props" data-slot="editable-cancel-trigger">
      <slot />
    </Button>
  </EditableCancelTrigger>
</template>
