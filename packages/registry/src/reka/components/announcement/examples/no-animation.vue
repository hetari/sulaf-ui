<script setup lang="ts">
import type { AnnouncementProps } from "@sulaf/registry/reka/components/announcement";

const props = withDefaults(
  defineProps<
    Omit<AnnouncementProps, "variant"> & {
      variant?: "default" | "secondary" | "destructive" | "outline" | "banner";
    }
  >(),
  {
    variant: "outline",
    ascii: true,
    disableAnimation: true,
    open: undefined,
  },
);
</script>

<template>
  <Announcement v-bind="props">
    <AnnouncementTag action="Read">New</AnnouncementTag>
    <AnnouncementContent as="a" href="#installation">
      <AnnouncementTitle>Version 2 is here</AnnouncementTitle>
    </AnnouncementContent>
    <AnnouncementArrow />
  </Announcement>
</template>
