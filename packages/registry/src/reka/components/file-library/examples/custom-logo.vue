<script setup lang="ts">
import { BookmarkIcon, UploadCloudIcon } from "@lucide/vue";
import type { FileLibraryProps } from "@sulaf/registry/reka/components/file-library";
import type { FileUploadHandlerOptions } from "@sulaf/registry/reka/components/file-upload";
import { promiseTimeout, reactiveOmit } from "@vueuse/core";

const props = withDefaults(defineProps<FileLibraryProps & { disableAnimation?: boolean }>(), {
  storageKey: "file-library-logo-demo",
  duration: 60 * 60 * 1000,
  disableAnimation: false,
});
const libraryProps = reactiveOmit(props, "disableAnimation");

/** A stand-in for your server. It returns the id that the server would give. */
async function upload(file: File, { signal, onProgress }: FileUploadHandlerOptions) {
  for (let progress = 0; progress <= 100; progress += 5) {
    if (signal.aborted) return;
    onProgress(progress);
    // oxlint-disable-next-line no-await-in-loop -- one step after another
    await promiseTimeout(80);
  }
  return { id: file.name };
}
</script>

<template>
  <FileUpload
    multiple
    :upload="upload"
    :disable-animation="props.disableAnimation"
    class="max-w-md"
  >
    <FileUploadDropzone>
      <UploadCloudIcon />
      <p class="text-sm font-medium">
        Drop files here or
        <FileUploadTrigger variant="link" class="h-auto p-0 text-foreground underline">
          browse
        </FileUploadTrigger>
      </p>
      <p class="text-xs text-muted-foreground">Saved files are not uploaded again.</p>
    </FileUploadDropzone>
    <FileUploadPanel>
      <FileUploadList v-slot="{ items }">
        <FileUploadItem v-for="{ file, key } in items" :key="key" :file="file">
          <FileUploadItemPreview />
          <FileUploadItemMetadata>
            <template #progress><FileUploadItemProgress /></template>
          </FileUploadItemMetadata>
          <FileLibraryBadge><BookmarkIcon /></FileLibraryBadge>
          <FileUploadItemDelete />
        </FileUploadItem>
      </FileUploadList>
    </FileUploadPanel>
    <FileLibrary v-bind="libraryProps">
      <template #title>Drag a saved file in</template>
      <template #badge><BookmarkIcon /></template>
    </FileLibrary>
  </FileUpload>
</template>
