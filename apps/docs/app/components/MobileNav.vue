<script setup lang="ts">
import { cn } from "cn";
import type { HTMLAttributes } from "vue";
import { ref } from "vue";

import { NAVIGATION } from "~/lib/navigation";
import type { NavCategory } from "~/lib/navigation";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();

const open = ref(false);
const links = [NAVIGATION.home, ...Object.values(NAVIGATION.main)];
const groups = await useNavGroups();
</script>

<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <Button
        variant="ghost"
        :class="
          cn(
            'extend-touch-target h-8 touch-manipulation items-center justify-start gap-2.5 bg-transparent p-0! hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 active:bg-transparent dark:hover:bg-transparent',
            props.class,
          )
        "
      >
        <div class="relative flex h-8 w-4 items-center justify-center">
          <div class="relative size-4">
            <span
              :class="
                cn(
                  'absolute left-0 block h-0.5 w-4 bg-foreground transition-all duration-100',
                  open ? 'top-[0.4rem] -rotate-45' : 'top-1',
                )
              "
            />
            <span
              :class="
                cn(
                  'absolute left-0 block h-0.5 w-4 bg-foreground transition-all duration-100',
                  open ? 'top-[0.4rem] rotate-45' : 'top-2.5',
                )
              "
            />
          </div>
          <span class="sr-only">Toggle Menu</span>
        </div>
        <span class="flex h-8 items-center text-lg leading-none font-medium"> Menu </span>
      </Button>
    </PopoverTrigger>

    <PopoverContent
      class="no-scrollbar h-(--reka-popper-available-height) w-(--reka-popper-available-width) overflow-y-auto rounded-none border-none bg-background p-0 shadow-none duration-100"
      align="start"
      side="bottom"
      :align-offset="-16"
      :side-offset="12"
    >
      <div class="flex flex-col gap-12 overflow-auto px-6 py-6">
        <div class="flex flex-col gap-4">
          <div class="text-sm font-medium text-muted-foreground">Menu</div>
          <div class="flex flex-col gap-3">
            <NuxtLink
              v-for="link in links"
              :key="link.href"
              class="text-2xl font-medium"
              :to="link.href"
              @click="open = false"
            >
              {{ link.name }}
            </NuxtLink>
          </div>
        </div>

        <div class="flex flex-col gap-8">
          <div v-for="group in groups" :key="group.title" class="flex flex-col gap-4">
            <div class="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <LucideIcon v-if="group.icon" :name="group.icon" class="size-4 shrink-0" />
              {{ group.title }}
              <span v-if="group.count" class="text-muted-foreground/70 tabular-nums">
                {{ group.count }}
              </span>
              <NavBadge :item="group" class="uppercase" />
            </div>
            <div
              v-for="list in [
                { title: '', path: group.title, entries: group.entries } as NavCategory,
                ...group.categories,
              ].filter((list) => list.entries.length || list.soon)"
              :key="list.path"
              class="flex flex-col gap-3"
            >
              <p
                v-if="list.title"
                class="mt-2 flex items-center gap-2 text-xs font-medium text-muted-foreground/80"
              >
                {{ list.title }}
                <NavBadge v-if="list.soon" :item="list" />
                <span v-else class="tabular-nums">{{ list.entries.length }}</span>
              </p>
              <NuxtLink
                v-if="list.soon"
                class="text-2xl font-medium text-muted-foreground"
                :to="list.overview?.path ?? list.path"
                @click="open = false"
              >
                Coming soon
              </NuxtLink>
              <NuxtLink
                v-for="item in list.entries"
                :key="item.path"
                class="flex items-center gap-2 text-2xl font-medium"
                :to="item.path"
                :external="item.external"
                :target="item.external ? '_blank' : undefined"
                @click="open = false"
              >
                <LucideIcon
                  v-if="item.navigation?.icon"
                  :name="item.navigation.icon"
                  class="size-6 shrink-0"
                />
                {{ item.title }}
                <span v-if="item.variants?.length" class="text-base text-muted-foreground">
                  {{ item.variants.length }}
                </span>
                <NavBadge
                  :item="item"
                  class="ms-auto h-5 px-2 text-[0.7rem] font-semibold tracking-widest uppercase"
                />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </PopoverContent>
  </Popover>
</template>
