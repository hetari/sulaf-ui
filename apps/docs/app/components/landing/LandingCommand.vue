<script setup lang="ts">
import { useMounted } from "@vueuse/core";

import type { PackageManager } from "~/composables/useUserConfig";

const props = defineProps<{
  /** Registry id of the item to install, such as `reka/rating`. */
  item: string;
  /** The item's name in brand green. */
  accent?: boolean;
}>();

const RUNNERS: Record<PackageManager, string> = {
  pnpm: "pnpm dlx",
  npm: "npx",
  yarn: "yarn dlx",
  bun: "bunx --bun",
};

const { registryUrl } = useRuntimeConfig().public;
const { config } = useConfig();

// The page is prerendered without the cookie, so the saved choice waits for the mount.
const mounted = useMounted();
const manager = computed({
  get: () => (mounted.value ? config.value.packageManager : "pnpm"),
  set: (packageManager) => (config.value = { ...config.value, packageManager }),
});

const start = computed(() => `${RUNNERS[manager.value]} shadcn-vue@latest add ${registryUrl}/`);
const command = computed(() => `${start.value}${props.item}.json`);
</script>

<template>
  <div dir="ltr" class="flex min-w-0 items-center gap-2 p-2">
    <Select v-model="manager">
      <SelectTrigger size="sm" aria-label="Package manager" class="w-22 shrink-0 font-mono">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem v-for="(_, name) in RUNNERS" :key="name" :value="name" class="font-mono">
          {{ name }}
        </SelectItem>
      </SelectContent>
    </Select>

    <code
      tabindex="0"
      aria-label="Install command"
      class="no-scrollbar min-w-0 flex-1 overflow-x-auto rounded-sm px-1 py-1.5 font-mono text-[13px] leading-[1.7] whitespace-nowrap text-muted-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      >{{ start
      }}<span
        :key="props.item"
        class="inline-block font-medium transition-[opacity,filter] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] starting:opacity-0 motion-safe:starting:blur-[2px]"
        :class="props.accent ? 'text-brand-text' : 'text-foreground'"
        >{{ props.item }}</span
      >.json</code
    >

    <DocsCodeCopyButton :value="command" size="icon-sm" />
  </div>
</template>
