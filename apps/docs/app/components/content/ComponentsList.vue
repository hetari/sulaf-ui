<script setup lang="ts">
import type { NavCategory } from "~/lib/navigation";

const props = withDefaults(
  defineProps<{
    /** Sidebar group title to list, for example "Components" or "Composables". */
    section?: string;
  }>(),
  { section: "Components" },
);

const groups = await useNavGroups();

const group = computed(() => groups.value.find((item) => item.title === props.section));
/** Pages in no category first, then one list per category. */
const lists = computed(() =>
  group.value
    ? [
        { title: "", path: "", entries: group.value.entries } as NavCategory,
        ...group.value.categories,
      ].filter((list) => list.entries.length > 0 || list.soon)
    : [],
);
</script>

<template>
  <section v-for="list in lists" :key="list.path" class="mt-8 first:mt-6">
    <h2
      v-if="list.title"
      class="mb-4 flex items-center gap-2 text-lg font-medium tracking-[-0.01em]"
    >
      {{ list.title }}
      <NavBadge v-if="list.soon" :item="list" />
      <span v-else class="text-sm font-normal text-muted-foreground tabular-nums">
        {{ list.entries.length }}
      </span>
    </h2>
    <p v-if="list.soon" class="text-muted-foreground">
      Coming soon.
      <NuxtLink
        :to="list.overview?.path ?? list.path"
        class="text-brand-text underline underline-offset-4"
      >
        See what is planned.
      </NuxtLink>
    </p>
    <div
      v-else
      class="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-x-8 lg:gap-x-16 lg:gap-y-6 xl:gap-x-20"
    >
      <NuxtLink
        v-for="entry in list.entries"
        :key="entry.path"
        :to="entry.path"
        class="inline-flex items-center gap-2 text-lg font-medium underline-offset-4 transition-colors hover:text-brand-text hover:underline md:text-base"
      >
        {{ entry.title }}
        <span v-if="entry.variants?.length" class="text-sm text-muted-foreground tabular-nums">
          {{ entry.variants.length }}
        </span>
        <NavBadge :item="entry" dot />
      </NuxtLink>
    </div>
  </section>
</template>
