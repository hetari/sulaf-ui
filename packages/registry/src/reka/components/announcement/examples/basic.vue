<script setup lang="ts">
import type { AnnouncementProps } from "@sulaf/registry/reka/components/announcement";
import { reactiveOmit } from "@vueuse/core";

const props = withDefaults(
  defineProps<
    Omit<AnnouncementProps, "variant"> & {
      variant?: "default" | "secondary" | "destructive" | "outline" | "banner";
      closeVariant?: "default" | "secondary" | "destructive" | "outline" | "ghost";
      closeSize?: "icon-xs" | "icon-sm" | "icon";
    }
  >(),
  {
    variant: "banner",
    ascii: true,
    open: undefined,
    closeVariant: "ghost",
    closeSize: "icon-sm",
  },
);
// These two belong to the close button, not to the announcement.
const rootProps = reactiveOmit(props, "closeVariant", "closeSize");
</script>

<template>
  <Announcement v-bind="rootProps">
    <AnnouncementTag action="Read">New</AnnouncementTag>
    <AnnouncementContent as="a" href="#installation">
      <AnnouncementTitle>Version 2 is here</AnnouncementTitle>
    </AnnouncementContent>
    <AnnouncementClose :variant="props.closeVariant" :size="props.closeSize" />
  </Announcement>
</template>
