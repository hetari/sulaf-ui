<script lang="ts" setup>
import { NAVIGATION } from "~/lib/navigation";
import { siteConfig } from "~/lib/siteConfig";

const CommandMenu = defineAsyncComponent(() => import("~/components/CommandMenu.vue"));
</script>

<template>
  <header class="sticky top-0 z-50 w-full">
    <!-- Fade-blur backdrop: solid behind the bar, blurring and fading out below it. -->
    <div
      aria-hidden="true"
      class="pointer-events-none absolute inset-x-0 top-0 -bottom-8 -z-10 backdrop-blur-md [background:linear-gradient(to_bottom,var(--background)_55%,color-mix(in_oklab,var(--background)_60%,transparent)_80%,transparent)] [mask-image:linear-gradient(to_bottom,#000_65%,transparent)]"
    />
    <div class="container-wrapper px-6 3xl:fixed:px-0">
      <div class="flex h-(--header-height) items-center 3xl:fixed:container">
        <MobileNav class="flex lg:hidden" />
        <Button variant="ghost" size="icon" class="hidden size-8 lg:flex" as-child>
          <NuxtLink :to="NAVIGATION.home.href">
            <div class="size-5 text-inherit">
              <img src="/logo.svg" alt="" class="size-5" />
            </div>
            <span class="sr-only">{{ siteConfig.name }}</span>
          </NuxtLink>
        </Button>

        <MainNav class="hidden lg:flex" />
        <div class="ms-auto flex items-center gap-2 md:flex-1 md:justify-end">
          <div class="hidden w-full flex-1 md:flex md:w-auto md:flex-none">
            <CommandMenu />
          </div>

          <Separator orientation="vertical" class="ml-2 hidden h-4! lg:block" />
          <GitHubLink />
          <TwitterLink />
          <Separator orientation="vertical" class="hidden h-4! 3xl:flex" />

          <SiteConfig class="hidden 3xl:flex" />
          <Separator orientation="vertical" class="h-4!" />
          <ModeSwitcher />
        </div>
      </div>
    </div>
  </header>
</template>
