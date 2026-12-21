<script lang="ts" setup>
import { NAVIGATION } from "~/lib/navigation";

const route = useRoute();
</script>

<template>
  <div
    class="relative z-10 flex min-h-svh flex-col bg-background overflow-x-clip"
    data-slot="layout"
  >
    <!-- The margin cancels the side padding of the layout on wide screens, so the strip meets the edges. -->
    <Announcement
      v-if="route.path === NAVIGATION.home.href"
      variant="banner"
      ascii
      class="3xl:-mx-2 3xl:w-auto 3xl:fixed:mx-0"
    >
      <AnnouncementTag action="Read">New</AnnouncementTag>
      <AnnouncementContent as-child>
        <NuxtLink to="/docs/components/date-time/date-field">
          <AnnouncementTitle>Winter release:</AnnouncementTitle>
          <AnnouncementDescription> date, month and year pickers are here</AnnouncementDescription>
        </NuxtLink>
      </AnnouncementContent>
      <AnnouncementClose />
    </Announcement>
    <SiteHeader />
    <main class="flex flex-1 flex-col">
      <slot />
    </main>
    <LandingFooter v-if="route.path === NAVIGATION.home.href" />
    <SiteFooter v-else />
  </div>
</template>
