<script setup lang="ts">
import type { AnnouncementProps } from "@sulaf/registry/reka/components/announcement";

const props = withDefaults(defineProps<AnnouncementProps>(), {
  variant: "banner",
  ascii: true,
  open: undefined,
});
</script>

<template>
  <Announcement v-bind="props">
    <AnnouncementTag action="Read">New</AnnouncementTag>
    <AnnouncementContent as="a" href="#installation">
      <AnnouncementTitle>Version 2 is here</AnnouncementTitle>
    </AnnouncementContent>
    <AnnouncementClose />
  </Announcement>
</template>
