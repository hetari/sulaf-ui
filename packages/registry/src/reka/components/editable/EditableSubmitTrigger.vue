<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { EditableSubmitTrigger } from "reka-ui";

import type { EditableSubmitTriggerProps } from "./types";

const props = withDefaults(defineProps<EditableSubmitTriggerProps>(), {
  variant: "default",
  size: "sm",
});
</script>

<template>
  <EditableSubmitTrigger as-child>
    <Button v-bind="props" data-slot="editable-submit-trigger">
      <slot />
    </Button>
  </EditableSubmitTrigger>
</template>
