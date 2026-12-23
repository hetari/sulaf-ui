<script setup lang="ts">
import type { EditableProps } from "@sulaf/registry/reka/components/editable";
import { Button } from "@sulaf/ui/components/ui/button";
import { ref } from "vue";

const props = withDefaults(defineProps<EditableProps>(), {
  defaultValue: "Sulaf",
  placeholder: "Your name",
  required: true,
  activationMode: "focus",
  submitMode: "blur",
});

const sent = ref("");

function onSubmit(event: Event) {
  sent.value = String(new FormData(event.target as HTMLFormElement).get("name"));
}
</script>

<template>
  <form class="flex max-w-sm flex-col gap-3" @submit.prevent="onSubmit">
    <Editable v-bind="props" id="name" name="name">
      <label for="name" class="text-sm font-medium">Display name</label>
      <EditableArea>
        <EditablePreview />
        <EditableInput aria-label="Display name" />
      </EditableArea>
    </Editable>
    <Button type="submit" size="sm" class="self-start">Save name</Button>
    <p v-if="sent" class="text-xs text-muted-foreground">Sent: name={{ sent }}</p>
  </form>
</template>
