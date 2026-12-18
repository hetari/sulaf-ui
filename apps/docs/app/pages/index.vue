<script setup lang="ts">
import { ArrowRightIcon, ComponentIcon, FishingHookIcon } from "@lucide/vue";

import { NAVIGATION } from "~/lib/navigation";
import { siteConfig } from "~/lib/siteConfig";

const title = "Build your own docs like Shadcn with the power of Nuxt & Vue";
const description = siteConfig.description;

// useSeoMeta({
//   title,
//   description,
//   ogTitle: title,
//   ogDescription: description,
//   ogImage: siteConfig.ogImage,
//   twitterImage: siteConfig.ogImage,
//   twitterCard: "summary_large_image",
// });

// Skipped while hydrating, for the reason in `docs/[...slug].vue`.
if (!useNuxtApp().isHydrating) {
  defineOgImage("Custom", {
    title,
    description,
  });
}
</script>

<template>
  <div class="flex size-full flex-col flex-1 items-center justify-center relative">
    <section
      data-enter
      aria-labelledby="landing-brand landing-headline"
      class="overflow-x-clip size-full flex flex-col flex-1 motion-safe:animate-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-700 motion-safe:fill-mode-both md:text-center text-left p-4 md:p-0 space-y-5 justify-center md:items-center max-w-2xl md:mx-auto"
    >
      <BorderBeam
        :thickness="2"
        :duration="6"
        color-mode="comet"
        :color="{
          light: ['#41B883', '#0ea5e9', '#16a34a', '#41B883'],
          dark: ['#4ade80', '#22d3ee', '#86efac', '#4ade80'],
        }"
        class="group/badge w-fit overflow-visible rounded-full"
      >
        <NuxtLink
          :to="siteConfig.links.github"
          target="_blank"
          rel="noopener noreferrer"
          class="block rounded-[inherit]"
        >
          <Button
            variant="outline"
            class="relative tracking-wider cursor-pointer rounded-[inherit]"
          >
            <span class="flex items-center gap-1.5">
              <GitHubStarsLogo
                class="size-4 text-foreground group-hover/badge:scale-110 transition-transform duration-300"
              />
              <span
                class="font-medium text-foreground/90 group-hover/badge:text-foreground transition-colors"
              >
                Open source
              </span>
            </span>
            <div
              class="flex items-center gap-1 overflow-visible group-hover/badge:text-foreground transition-colors ml-1 border-l border-border/50 pl-2"
            >
              <GitHubStars :value="3200" animate-display class="inline-flex items-center gap-1">
                <span class="text-xs font-semibold">Star on GitHub</span>
                <GitHubStarsParticles
                  :count="5"
                  :radius="14"
                  :size="3"
                  class="overflow-visible text-yellow-500"
                >
                  <GitHubStarsIcon />
                </GitHubStarsParticles>
              </GitHubStars>
              <ArrowRightIcon
                class="size-3 translate-x-0 group-hover/badge:translate-x-0.5 transition-transform"
              />
            </div>
          </Button>
        </NuxtLink>
      </BorderBeam>

      <!-- <div
          class="animate-in fade-in zoom-in duration-1000 delay-300 absolute top-0 right-0 blur-xl hidden md:block -z-1 opacity-75"
        >
          <svg
            width="200"
            height="200"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="text-primary transform-gpu"
          >
            <path
              d="M0.135418 193.289C1.60539 179.975 10.5091 168.828 24.0643 163.156C30.8997 160.369 30.8998 160.369 74.8519 159.748C111.969 159.233 119.78 158.816 124.904 157.272C133.21 154.902 137.851 152.319 143.216 147.367C150.177 140.861 152.498 135.394 152.13 127.14C151.763 120.119 151.763 120.119 98.0459 119.604C40.7906 118.983 42.1241 119.09 29.5558 113.622C18.0796 108.563 8.18878 98.4541 3.30637 86.4811C-0.725544 76.4695 -0.473595 62.0202 3.91532 50.9791C12.8296 28.7904 33.9447 11.3501 62.0316 2.8829C69.8435 0.513141 70.5785 0.513156 135.163 0.096008C200.356 -0.214634 200.356 -0.214648 199.747 7.32064C198.77 20.3232 190.35 31.0537 176.92 36.4233C168.867 39.6185 168.867 39.6185 122.468 40.1422C76.3219 40.657 76.0699 40.6569 69.9695 43.2397C66.6726 44.5799 60.8136 48.2988 56.9077 51.4939C49.3374 57.9997 46.1664 64.2924 46.1664 73.372C46.1664 78.3245 46.1665 78.3245 98.4239 78.3245C154.094 78.3245 158.252 78.6351 169.843 83.5877C197.92 95.7648 208.304 128.276 192.796 155.417C180.826 176.061 164.1 188.753 138.344 196.289C127.351 199.59 127.351 199.59 63.3756 199.901C-0.599589 200.211 -0.599567 200.211 0.135418 193.297V193.289Z"
              fill="currentcolor"
            />
          </svg>
        </div> -->

      <p class="text-sm font-medium text-foreground/80">A shadcn-vue registry</p>

      <p
        id="landing-brand"
        class="font-mono text-[clamp(2.75rem,10vw,4.25rem)] font-bold leading-[0.95] tracking-[-0.06em] text-foreground"
        aria-label="Sulaf"
      >
        Sulaf
      </p>

      <h1
        id="landing-headline"
        class="text-balance text-2xl font-semibold leading-snug tracking-tight text-foreground sm:text-3xl md:text-[2rem] md:leading-tight"
      >
        Components you copy into your repo
      </h1>

      <p class="text-lg md:text-xl leading-relaxed text-pretty text-foreground/80 md:max-w-[42ch]">
        {{ siteConfig.description }}
      </p>

      <div class="flex flex-col gap-2 mt-4">
        <div class="flex md:justify-center justify-start gap-2 mt-4">
          <NuxtLink class="w-fit" :to="NAVIGATION.main.docs.href">
            <Button class="group font-bold">
              <span>Get Started</span>
              <ArrowRightIcon
                class="size-4 md:transition-all md:group-hover:translate-x-1 md:will-change-auto"
              />
            </Button>
          </NuxtLink>

          <NuxtLink class="w-fit" :to="NAVIGATION.main.components.href">
            <Button class="group" variant="outline">
              <span>{{ NAVIGATION.main.components.name }}</span>
              <ComponentIcon
                class="size-4 md:transition-all md:group-hover:scale-110 md:will-change-auto"
              />
            </Button>
          </NuxtLink>
        </div>

        <NuxtLink class="w-fit md:mx-auto mx-0" :to="NAVIGATION.main.composables.href">
          <Button class="group" variant="outline">
            <span>{{ NAVIGATION.main.composables.name }}</span>
            <FishingHookIcon
              class="size-4 md:transition-all md:group-hover:rotate-0 -rotate-45 md:will-change-auto"
            />
          </Button>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
