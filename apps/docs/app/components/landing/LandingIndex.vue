<script setup lang="ts">
import { NAVIGATION } from "~/lib/navigation";

const groups = await useNavGroups();
const components = computed(() =>
  groups.value.find(({ title }) => title === NAVIGATION.main.components.name),
);
/** Names shown in a category. The rest are on the components page. */
const SHOWN = 3;
const categories = computed(
  () =>
    components.value?.categories
      .filter(({ entries }) => entries.length > 0)
      .map(({ title, path, entries }) => ({
        title,
        path,
        entries: entries.slice(0, SHOWN),
        more: Math.max(0, entries.length - SHOWN),
      })) ?? [],
);
</script>

<template>
  <section v-if="components" aria-labelledby="landing-index" class="flex flex-col gap-8 md:gap-10">
    <div class="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:items-end lg:gap-12">
      <LandingHeading id="landing-index">
        <span class="tabular-nums">{{ components.count }}</span> components
      </LandingHeading>
      <p class="max-w-prose text-lg leading-[1.55] text-pretty text-muted-foreground">
        Each page has live examples, the install command and every prop. There are also
        <NuxtLink
          :to="NAVIGATION.main.composables.href"
          class="text-brand-text underline underline-offset-4"
          >composables</NuxtLink
        >
        and
        <NuxtLink
          :to="NAVIGATION.main.utilities.href"
          class="text-brand-text underline underline-offset-4"
          >utilities</NuxtLink
        >.
      </p>
    </div>

    <div class="flex flex-col gap-6 md:gap-4">
      <div
        v-for="category in categories"
        :key="category.path"
        class="grid gap-x-8 gap-y-2 md:grid-cols-[12rem_minmax(0,1fr)] md:items-baseline"
      >
        <h3 class="text-sm text-muted-foreground">{{ category.title }}</h3>
        <ul class="group/names flex flex-wrap gap-x-6 gap-y-1">
          <li v-for="entry in category.entries" :key="entry.path">
            <!-- The names beside the one under the pointer step back. -->
            <NuxtLink
              :to="entry.path"
              class="block rounded-sm py-0.5 text-lg font-medium tracking-[-0.01em] underline-offset-4 outline-none transition-colors duration-150 group-hover/names:not-hover:text-muted-foreground hover:text-brand-text focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:py-2"
            >
              {{ entry.title }}
            </NuxtLink>
          </li>
          <li v-if="category.more">
            <NuxtLink
              :to="NAVIGATION.main.components.href"
              class="block rounded-sm py-0.5 text-lg text-muted-foreground tabular-nums underline-offset-4 outline-none hover:text-brand-text hover:underline focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:py-2"
            >
              +{{ category.more }} more<span class="sr-only"> in {{ category.title }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
