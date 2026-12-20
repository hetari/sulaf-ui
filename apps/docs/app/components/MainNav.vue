<script lang="ts" setup>
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

import { NAVIGATION } from "~/lib/navigation";

const props = defineProps<{
  class?: HTMLAttributes["class"];
}>();

const { path } = toRefs(useRoute());
const links = Object.values(NAVIGATION.main);
</script>

<template>
  <nav :class="cn('items-center', props.class)" aria-label="Main Navigation">
    <Button v-for="link in links" :key="link.href" as-child size="sm" variant="ghost">
      <NuxtLink
        :class="
          cn(
            'rounded-[14px] font-normal transition-colors duration-150 hover:bg-transparent hover:text-foreground dark:hover:bg-transparent',
            path === link.href ? 'text-foreground' : 'text-muted-foreground',
          )
        "
        :to="link.href"
      >
        {{ link.name }}
      </NuxtLink>
    </Button>
  </nav>
</template>
