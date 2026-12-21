<script setup lang="ts">
import { SparklesIcon, StarIcon, ZapIcon } from "@lucide/vue";
import type { AnnouncementProps } from "@sulaf/registry/reka/components/announcement";
import { Avatar, AvatarFallback } from "@sulaf/ui/components/ui/avatar";

const props = withDefaults(defineProps<AnnouncementProps>(), {
  as: "a",
  variant: "outline",
  open: undefined,
});
</script>

<template>
  <Announcement v-bind="props" href="#installation">
    <AnnouncementMedia aria-hidden="true">
      <Avatar>
        <AvatarFallback><SparklesIcon /></AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback><ZapIcon /></AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback><StarIcon /></AvatarFallback>
      </Avatar>
    </AnnouncementMedia>
    <AnnouncementContent>
      <AnnouncementTitle>Works over MCP</AnnouncementTitle>
      <AnnouncementDescription> with your coding agent</AnnouncementDescription>
    </AnnouncementContent>
    <AnnouncementArrow />
  </Announcement>
</template>
