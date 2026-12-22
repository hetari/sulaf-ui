<script setup lang="ts">
import { UploadCloudIcon } from "@lucide/vue";
import type { FileUploadProps } from "@sulaf/registry/reka/components/file-upload";

const props = withDefaults(defineProps<FileUploadProps>(), {
  multiple: true,
  disabled: false,
  required: false,
  disableAnimation: false,
  accept: "image/*",
  maxFiles: 3,
  maxSize: 2 * 1024 * 1024,
});

const reasons = {
  type: "Choose an image file.",
  size: "Choose an image of 2 MB or less.",
  count: "You can add up to 3 images.",
  duplicate: "The file is already in the list.",
  custom: "Choose another file.",
};
</script>

<template>
  <FileUpload v-slot="{ rejections }" v-bind="props" class="max-w-md">
    <FileUploadDropzone>
      <UploadCloudIcon />
      <p class="text-sm font-medium">
        Drop images here or
        <FileUploadTrigger variant="link" class="h-auto p-0 text-foreground underline">
          browse
        </FileUploadTrigger>
      </p>
      <p class="text-xs text-muted-foreground">Up to 3 images, 2 MB each</p>
    </FileUploadDropzone>
    <ul v-if="rejections.length" class="px-4 pt-3 text-xs text-destructive">
      <li v-for="{ file, reason, message } in rejections" :key="file.name">
        {{ file.name }}: {{ message ?? reasons[reason as keyof typeof reasons] }}
      </li>
    </ul>
    <FileUploadPanel>
      <FileUploadList v-slot="{ items }">
        <FileUploadItem v-for="{ file, key } in items" :key="key" :file="file">
          <FileUploadItemPreview />
          <FileUploadItemMetadata>
            <template #progress><FileUploadItemProgress /></template>
          </FileUploadItemMetadata>
          <FileUploadItemRetry />
          <FileUploadItemDelete />
        </FileUploadItem>
      </FileUploadList>
    </FileUploadPanel>
  </FileUpload>
</template>
