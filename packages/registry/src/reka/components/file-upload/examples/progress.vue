<script setup lang="ts">
import { UploadCloudIcon } from "@lucide/vue";
import type {
  FileUploadHandlerOptions,
  FileUploadProps,
} from "@sulaf/registry/reka/components/file-upload";
import { promiseTimeout } from "@vueuse/core";

const props = withDefaults(defineProps<FileUploadProps>(), {
  multiple: true,
  disabled: false,
  required: false,
  disableAnimation: false,
  accept: "image/*,.pdf,.zip",
  maxSize: 20 * 1024 * 1024,
});

const failed = new WeakSet<File>();

/** A stand-in for your server. The first try of each file fails, so you can retry it. */
async function upload(file: File, { signal, onProgress }: FileUploadHandlerOptions) {
  for (let progress = 0; progress <= 100; progress += 5) {
    if (signal.aborted) return;
    if (progress === 60 && !failed.has(file)) {
      failed.add(file);
      throw new Error("The connection was lost.");
    }
    onProgress(progress);
    // oxlint-disable-next-line no-await-in-loop -- one step after another
    await promiseTimeout(80);
  }
}
</script>

<template>
  <FileUpload v-bind="props" :upload="upload" class="max-w-md">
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
