<script setup lang="ts">
import { CheckIcon, PencilIcon, X } from "@lucide/vue";
import type { EditableProps } from "@sulaf/registry/reka/components/editable";

const props = withDefaults(defineProps<EditableProps>(), {
  defaultValue: "Quarterly report",
  activationMode: "none",
  submitMode: "none",
});
</script>

<template>
  <!-- With `submit-mode="none"`, only the check button saves. -->
  <Editable v-slot="{ isEditing }" v-bind="props" class="max-w-sm">
    <div class="flex items-center gap-2">
      <EditableArea class="flex-1">
        <EditablePreview />
        <EditableInput aria-label="Title" />
      </EditableArea>
      <template v-if="isEditing">
        <EditableSubmitTrigger variant="outline" size="icon-sm" aria-label="Save">
          <CheckIcon />
        </EditableSubmitTrigger>
        <EditableCancelTrigger variant="outline" size="icon-sm" aria-label="Cancel">
          <X />
        </EditableCancelTrigger>
      </template>
      <EditableEditTrigger v-else variant="outline" size="icon-sm" aria-label="Edit">
        <PencilIcon />
      </EditableEditTrigger>
    </div>
  </Editable>
</template>
