<script setup lang="ts">
import type { EditableProps } from "@sulaf/registry/reka/components/editable";

const props = withDefaults(defineProps<EditableProps>(), {
  defaultValue: "Designer and builder of small tools.",
  placeholder: "Write a short bio",
  autoResize: false,
  activationMode: "focus",
  submitMode: "blur",
});
</script>

<template>
  <Editable v-bind="props" class="max-w-sm">
    <EditableArea>
      <EditablePreview class="h-auto min-h-16 items-start py-2 break-words whitespace-pre-wrap" />
      <EditableInput
        as="textarea"
        aria-label="Bio"
        class="flex field-sizing-content h-auto min-h-16 resize-none py-2"
      />
    </EditableArea>
  </Editable>
</template>
