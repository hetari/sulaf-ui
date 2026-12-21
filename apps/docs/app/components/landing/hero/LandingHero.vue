<script setup lang="ts">
import { NAVIGATION } from "~/lib/navigation";

import HeroBench from "./HeroBench.vue";
import HeroDots from "./HeroDots.vue";
import HeroHeadline from "./HeroHeadline.vue";

defineProps<{ title: string }>();
</script>

<template>
  <section aria-label="Introduction" class="relative isolate flex flex-col gap-12 md:gap-16">
    <HeroDots class="absolute inset-x-[calc(50%-50vw)] -top-20 -z-10 h-[34rem] md:-top-28" />

    <div class="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
      <div class="flex min-w-0 flex-col items-start gap-5">
        <Announcement ascii beam-color="var(--brand)">
          <AnnouncementTag action="Read">New</AnnouncementTag>
          <AnnouncementContent as-child>
            <NuxtLink to="/docs/components/feedback/announcement">
              <AnnouncementTitle>Announcement is here</AnnouncementTitle>
            </NuxtLink>
          </AnnouncementContent>
          <AnnouncementClose />
        </Announcement>
        <HeroHeadline :text="title" />
        <p
          class="max-w-[52ch] text-lg leading-[1.55] text-pretty text-muted-foreground ease-[var(--ease-settle)] fill-mode-backwards motion-safe:animate-in motion-safe:delay-300 motion-safe:duration-700 motion-safe:fade-in"
        >
          Sulaf adds to shadcn-vue what it's missing:
          <span class="text-foreground"
            >a data grid, a kanban board, file uploads, date fields</span
          >
          and more. One command copies the source
          <span class="text-foreground">into your project</span>.
        </p>
      </div>
      <div class="flex flex-wrap gap-2">
        <LandingCta :to="NAVIGATION.main.components.href">Browse components</LandingCta>
        <LandingCta to="/docs/getting-started/installation" variant="secondary">
          Set up a project
        </LandingCta>
      </div>
    </div>

    <div class="flex flex-col gap-3">
      <p class="max-w-[60ch] text-sm text-pretty text-muted-foreground">
        A tailoring shop's order desk, built from the real components. Point at one, and the command
        changes to install it.
      </p>
      <HeroBench />
    </div>
  </section>
</template>
