<script setup lang="ts">
import type { EditableProps } from "@sulaf/registry/reka/components/editable";
import { ref } from "vue";

const props = withDefaults(defineProps<EditableProps>(), {
  placeholder: "Add a title",
  activationMode: "focus",
  submitMode: "blur",
});

const title = ref("My first note");
const saved = ref(title.value);
</script>

<template>
  <div class="flex max-w-sm flex-col gap-2">
    <Editable v-bind="props" v-model="title" @submit="saved = $event ?? ''">
      <EditableArea>
        <EditablePreview />
        <EditableInput aria-label="Title" />
      </EditableArea>
    </Editable>
    <p class="text-xs text-muted-foreground">Draft: {{ title }}</p>
    <p class="text-xs text-muted-foreground">Saved: {{ saved }}</p>
  </div>
</template>
