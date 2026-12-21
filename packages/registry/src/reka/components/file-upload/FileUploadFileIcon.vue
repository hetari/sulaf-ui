<script setup lang="ts">
import {
  ArchiveIcon,
  AudioLinesIcon,
  FileIcon,
  FileTextIcon,
  ImageIcon,
  VideoIcon,
} from "@lucide/vue";

/** The icon for the type of a file. */
defineProps<{ file: File }>();
</script>

<template>
  <ImageIcon v-if="file.type.startsWith('image/')" />
  <VideoIcon v-else-if="file.type.startsWith('video/')" />
  <AudioLinesIcon v-else-if="file.type.startsWith('audio/')" />
  <FileTextIcon v-else-if="file.type.startsWith('text/') || file.type === 'application/pdf'" />
  <ArchiveIcon v-else-if="file.type === 'application/zip' || file.name.endsWith('.zip')" />
  <FileIcon v-else />
</template>
