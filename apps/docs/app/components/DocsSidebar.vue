<script setup lang="ts">
import { ChevronDown } from "@lucide/vue";
import { motion, useReducedMotion } from "motion-v";

import type { NavCategory } from "~/lib/navigation";

const groups = await useNavGroups();
const { path } = toRefs(useRoute());
const reduceMotion = useReducedMotion();

// Passed to each trigger and content. Left to itself, `Collapsible` adds `aria-controls`
// after hydration, which is a hydration mismatch.
const sidebarId = useId();

/** Open state by category path. Kept across pages, so a closed category stays closed. */
const open = useState<Record<string, boolean>>("docs-sidebar-categories", () => ({}));

const contains = (category: NavCategory) =>
  category.overview?.path === path.value ||
  category.entries.some(
    (entry) =>
      entry.path === path.value || entry.variants?.some((variant) => variant.path === path.value),
  );

/** Categories start closed; the one holding the current page opens. */
const isOpen = (category: NavCategory) => open.value[category.path] ?? false;

// Opening a page opens its category.
watch(
  path,
  () => {
    for (const group of groups.value) {
      for (const category of group.categories) {
        if (contains(category)) open.value[category.path] = true;
      }
    }
  },
  { immediate: true },
);
</script>

<template>
  <Sidebar
    class="sticky top-[calc(var(--header-height)+1px)] z-30 hidden h-[calc(100svh-var(--footer-height)-4rem)] bg-transparent lg:flex"
    collapsible="none"
  >
    <SidebarContent class="no-scrollbar overflow-x-hidden px-2">
      <div
        class="sticky -top-1 z-10 h-8 shrink-0 bg-linear-to-b from-background via-background/80 to-background/50 blur-xs"
      />

      <SidebarGroup v-for="group in groups" :key="group.title">
        <SidebarGroupLabel class="flex items-center gap-2 px-2 text-sm font-medium text-foreground">
          <LucideIcon
            v-if="group.icon"
            :name="group.icon"
            class="size-4 shrink-0 text-muted-foreground"
          />
          {{ group.title }}
          <span v-if="group.soon" class="ms-auto text-xs font-normal text-muted-foreground">
            Soon
          </span>
          <span
            v-else-if="group.count"
            class="ms-auto text-xs font-normal text-muted-foreground tabular-nums"
          >
            {{ group.count }}
          </span>
        </SidebarGroupLabel>
        <SidebarGroupContent>
          <DocsSidebarEntries v-if="group.entries.length" :entries="group.entries" />

          <Collapsible
            v-for="category in group.categories"
            :key="category.path"
            :open="isOpen(category)"
            class="group/category"
            @update:open="(value: boolean) => (open[category.path] = value)"
          >
            <CollapsibleTrigger
              :aria-controls="`${sidebarId}-${category.path}`"
              :class="[
                'flex h-7 w-full items-center gap-2 rounded-md px-2 text-start text-sm text-muted-foreground outline-none transition-colors hover:bg-accent/50 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring group-data-[state=open]/category:text-foreground',
              ]"
            >
              <ChevronDown
                class="size-3.5 shrink-0 -rotate-90 text-muted-foreground transition-transform group-data-[state=open]/category:rotate-0 rtl:rotate-90 rtl:group-data-[state=open]/category:rotate-0"
              />
              {{ category.title }}
              <span class="ms-auto text-xs text-muted-foreground tabular-nums">
                {{ category.soon ? "Soon" : category.entries.length }}
              </span>
            </CollapsibleTrigger>
            <!-- Kept mounted so Motion can animate the close. `visibility` takes the closed
                 links out of the tab order and the accessibility tree. -->
            <CollapsibleContent force-mount>
              <motion.div
                :id="`${sidebarId}-${category.path}`"
                class="overflow-hidden"
                :initial="false"
                :animate="
                  isOpen(category)
                    ? { height: 'auto', opacity: 1, visibility: 'visible' }
                    : { height: 0, opacity: 0, visibility: 'hidden' }
                "
                :transition="{ duration: reduceMotion ? 0 : 0.2, ease: 'easeOut' }"
              >
                <DocsSidebarEntries
                  class="ms-[0.95rem] mt-0.5 mb-1.5 border-s border-border ps-1.5"
                  :entries="
                    category.soon
                      ? [
                          {
                            ...category.overview,
                            title: 'Coming soon',
                            path: category.overview?.path ?? category.path,
                            soon: false,
                          },
                        ]
                      : category.entries
                  "
                />
              </motion.div>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroupContent>
      </SidebarGroup>
      <div
        class="sticky -bottom-1 z-10 h-16 shrink-0 bg-linear-to-t from-background via-background/80 to-background/50 blur-xs"
      />
    </SidebarContent>
  </Sidebar>
</template>

<style scoped>
:deep([data-sidebar="menu-button"][data-active="true"]),
[data-sidebar="menu-button"][data-active="true"] {
  border-color: var(--accent);
}
</style>
