<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import { injectCommandStackContext } from "./context";
import type { CommandStackBreadcrumbProps } from "./types";

const props = defineProps<CommandStackBreadcrumbProps>();

const { pages, pageData, showBreadcrumb } = injectCommandStackContext();
</script>

<template>
  <nav
    v-if="showBreadcrumb"
    aria-label="Breadcrumb"
    data-slot="command-stack-breadcrumb"
    :class="cn('px-1 pt-1', props.class)"
  >
    <ol class="flex flex-wrap items-center gap-1">
      <li
        v-for="(page, index) in pages"
        :key="`${page}-${index}`"
        data-slot="command-stack-breadcrumb-item"
        :aria-current="index === pages.length - 1 ? 'page' : undefined"
        class="bg-muted text-muted-foreground aria-[current=page]:text-foreground inline-flex h-5 items-center rounded-sm px-1.5 text-xs font-medium"
      >
        {{ pageData.get(page)?.label ?? page }}
      </li>
    </ol>
  </nav>
</template>
