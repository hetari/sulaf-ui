<script setup lang="ts">
import type { EditableProps } from "@sulaf/registry/reka/components/editable";

const props = withDefaults(defineProps<EditableProps>(), {
  defaultValue: "Click to edit",
  activationMode: "focus",
  submitMode: "blur",
});
</script>

<template>
  <Editable v-bind="props" class="max-w-sm">
    <EditableArea>
      <EditablePreview />
      <EditableInput aria-label="Title" />
    </EditableArea>
  </Editable>
</template>
