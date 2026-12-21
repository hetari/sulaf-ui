<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { useTemplateRef, watch } from "vue";

import { injectCommandStackContext } from "./context";
import type { CommandStackBreadcrumbProps } from "./types";

const props = defineProps<CommandStackBreadcrumbProps>();

const { pages, pageData, showBreadcrumb, enter } = injectCommandStackContext();

// Only a page that was added to the trail slides in. The rest stays still.
const list = useTemplateRef("list");
watch(
  () => pages.value.length,
  (length, oldLength) => {
    if (length > oldLength) enter(list.value?.lastElementChild, { x: 4 });
  },
  { flush: "post" },
);
</script>

<template>
  <nav
    v-if="showBreadcrumb"
    aria-label="Breadcrumb"
    data-slot="command-stack-breadcrumb"
    :class="cn('px-1 pt-1', props.class)"
  >
    <ol ref="list" class="flex flex-wrap items-center gap-1">
      <li
        v-for="(page, index) in pages"
        :key="`${page}-${index}`"
        data-slot="command-stack-breadcrumb-item"
        :aria-current="index === pages.length - 1 ? 'page' : undefined"
        class="bg-muted/60 text-muted-foreground aria-[current=page]:text-foreground inline-flex h-5 items-center rounded-full px-2 text-xs font-medium"
      >
        {{ pageData.get(page)?.label ?? page }}
      </li>
    </ol>
  </nav>
</template>
