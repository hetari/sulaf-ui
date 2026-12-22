<script setup lang="ts">
import type { FileUploadProps } from "@sulaf/registry/reka/components/file-upload";
import { Button } from "@sulaf/ui/components/ui/button";
import { ref } from "vue";

const props = withDefaults(defineProps<FileUploadProps>(), {
  name: "resume",
  accept: ".pdf,.doc,.docx",
  required: true,
  multiple: false,
  disabled: false,
});

const sent = ref("");

function onSubmit(event: Event) {
  const file = new FormData(event.target as HTMLFormElement).get("resume") as File;
  sent.value = file.name;
}
</script>

<template>
  <form class="flex w-full max-w-md flex-col gap-3" @submit.prevent="onSubmit">
    <FileUpload v-bind="props">
      <FileUploadTrigger>Choose your resume</FileUploadTrigger>
      <FileUploadList v-slot="{ items }">
        <FileUploadItem v-for="{ file, key } in items" :key="key" :file="file" class="bg-muted/60">
          <FileUploadItemPreview />
          <FileUploadItemMetadata />
          <FileUploadItemDelete />
        </FileUploadItem>
      </FileUploadList>
    </FileUpload>
    <Button type="submit" size="sm">Send resume</Button>
    <p v-if="sent" class="text-xs text-muted-foreground">Sent: {{ sent }}</p>
  </form>
</template>
