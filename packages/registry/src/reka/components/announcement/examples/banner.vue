<script setup lang="ts">
import type { AnnouncementProps } from "@sulaf/registry/reka/components/announcement";

// A banner has no running light, so the panel does not offer its color.
const props = withDefaults(defineProps<Omit<AnnouncementProps, "beamColor">>(), {
  variant: "banner",
  ascii: true,
  open: undefined,
});
</script>

<template>
  <Announcement v-bind="props">
    <AnnouncementTag action="Read">New</AnnouncementTag>
    <AnnouncementContent as="a" href="#installation">
      <AnnouncementTitle>Winter release:</AnnouncementTitle>
      <AnnouncementDescription> date, month and year pickers are here</AnnouncementDescription>
    </AnnouncementContent>
    <AnnouncementClose />
  </Announcement>
</template>
