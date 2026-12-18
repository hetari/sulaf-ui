<script setup lang="ts">
import type { NavEntry } from "~/lib/navigation";

defineProps<{ entries: NavEntry[] }>();

const { path } = toRefs(useRoute());

/** A family opens while its overview or one of its variants is the current page. */
const isOpen = (entry: NavEntry) =>
  entry.path === path.value || Boolean(entry.variants?.some((page) => page.path === path.value));
</script>

<template>
  <SidebarMenu class="gap-0.5">
    <SidebarMenuItem v-for="entry in entries" :key="entry.path">
      <SidebarMenuButton
        as-child
        :is-active="entry.path === path"
        class="relative h-7.5 w-fit overflow-visible border border-transparent text-[0.8rem] font-medium after:absolute after:inset-x-0 after:-inset-y-1 after:z-0 after:rounded-md data-[active=true]:bg-accent 3xl:fixed:w-full 3xl:fixed:max-w-48"
      >
        <NuxtLink
          :to="entry.path"
          :external="entry.external"
          :target="entry.external ? '_blank' : undefined"
        >
          <span class="absolute inset-0 flex w-(--sidebar-width) bg-transparent" />
          <LucideIcon
            v-if="entry.navigation?.icon"
            :name="entry.navigation.icon"
            class="me-2 size-4 shrink-0"
          />
          {{ entry.title }}
          <span v-if="entry.variants?.length" class="text-xs text-muted-foreground tabular-nums">
            {{ entry.variants.length }}
          </span>
          <NavBadge :item="entry" class="ms-auto" />
        </NuxtLink>
      </SidebarMenuButton>

      <SidebarMenuSub v-if="entry.variants?.length && isOpen(entry)" class="me-0 pe-0">
        <SidebarMenuSubItem v-for="variant in entry.variants" :key="variant.path">
          <SidebarMenuSubButton
            as-child
            size="sm"
            :is-active="variant.path === path"
            class="text-[0.8rem] data-[active=true]:bg-accent"
          >
            <NuxtLink :to="variant.path">
              {{ variant.title }}
              <NavBadge :item="variant" class="ms-auto" />
            </NuxtLink>
          </SidebarMenuSubButton>
        </SidebarMenuSubItem>
      </SidebarMenuSub>
    </SidebarMenuItem>
  </SidebarMenu>
</template>
