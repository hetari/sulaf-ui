<script setup lang="ts">
import TeardownInstall from "./TeardownInstall.vue";
import TeardownStage from "./TeardownStage.vue";
import type { SourceFile } from "./types";

/** The Angle Slider taken apart, then installed. */

// A glob, not an import: the registry may not be built yet, and then the code is left out.
const built = import.meta.glob<{ files: { path: string; content: string }[] }>(
  "@sulaf/registry-dist/r/reka/angle-slider.json",
  { import: "default" },
);

/** The files that the sections show. The others only need their names. */
const SHOWN = new Set([
  "AngleSliderTrack.vue",
  "AngleSliderRange.vue",
  "useAngleSlider.ts",
  "context.ts",
]);

const { data: files } = await useAsyncData("landing-teardown", async () => {
  const load = Object.values(built)[0];
  if (!load) return [];
  const item = await load();
  return item.files.map(({ path, content }): SourceFile => {
    const name = path.split("/").at(-1) ?? path;
    // The CLI rewrites this build path to the alias of your project.
    return {
      name,
      content: SHOWN.has(name) ? content.replaceAll("@/registry/sulaf/", "@/") : "",
    };
  });
});

const angle = ref([135]);
</script>

<template>
  <div class="flex flex-col gap-16 md:gap-24">
    <div class="flex flex-col gap-8 md:gap-10">
      <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-12">
        <LandingHeading id="landing-apart">Take one component apart</LandingHeading>
        <p class="max-w-prose text-lg leading-[1.55] text-pretty text-muted-foreground">
          This is the
          <NuxtLink
            to="/docs/components/controls/angle-slider"
            class="text-brand-text underline underline-offset-4"
            >Angle Slider</NuxtLink
          >. See
          <span class="text-foreground">what draws it, what moves it and what colors it</span>.
        </p>
      </div>
      <TeardownStage v-model="angle" :files="files ?? []" />
    </div>
    <TeardownInstall v-model="angle" :files="files ?? []" />
  </div>
</template>
