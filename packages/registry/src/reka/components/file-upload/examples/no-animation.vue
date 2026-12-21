<script setup lang="ts">
import { UploadCloudIcon } from "@lucide/vue";
import type { FileUploadProps } from "@sulaf/registry/reka/components/file-upload";

const props = withDefaults(defineProps<FileUploadProps>(), {
  multiple: true,
  disabled: false,
  required: false,
  disableAnimation: true,
  accept: "image/*,.pdf,.zip",
  maxSize: 20 * 1024 * 1024,
});
</script>

<template>
  <FileUpload v-bind="props" class="max-w-md">
    <FileUploadDropzone>
      <UploadCloudIcon />
      <p class="text-sm font-medium">
        Drop files here or
        <FileUploadTrigger variant="link" class="h-auto p-0 text-foreground underline">
          browse
        </FileUploadTrigger>
      </p>
      <p class="text-xs text-muted-foreground">Images, PDFs and ZIPs, up to 20 MB each</p>
    </FileUploadDropzone>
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
