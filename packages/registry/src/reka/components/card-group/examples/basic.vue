<script setup lang="ts">
import { GlobeIcon } from "@lucide/vue";
import type { CardGroupProps } from "@sulaf/registry/reka/components/card-group";
import { Badge } from "@sulaf/ui/components/ui/badge";
import { Progress } from "@sulaf/ui/components/ui/progress";

const props = withDefaults(defineProps<CardGroupProps>(), {
  expandOnHover: true,
  selectable: true,
});

const sites = [
  {
    name: "Docs",
    domain: "docs.acme.dev",
    status: "Queued",
    usage: 18,
    tone: "chart-2",
  },
  {
    name: "Storefront",
    domain: "shop.acme.dev",
    status: "Building",
    usage: 46,
    tone: "chart-4",
  },
  {
    name: "Dashboard",
    domain: "app.acme.dev",
    status: "Live",
    usage: 72,
    tone: "chart-1",
  },
] as const;
</script>

<template>
  <CardGroup v-bind="props">
    <CardGroupCard v-for="site in sites" :key="site.name" :tone="site.tone">
      <div class="flex items-start gap-3">
        <div class="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background/70">
          <GlobeIcon class="size-5" />
        </div>
        <div class="min-w-0 flex-1">
          <p class="truncate text-sm font-medium">{{ site.name }}</p>
          <p class="truncate text-xs text-muted-foreground">{{ site.domain }}</p>
        </div>
        <Badge variant="secondary" class="bg-background/70">{{ site.status }}</Badge>
      </div>
      <div class="flex flex-col gap-2">
        <p class="text-xs text-muted-foreground tabular-nums">{{ site.usage }}% of bandwidth</p>
        <Progress
          :model-value="site.usage"
          :aria-label="`${site.name} bandwidth`"
          class="h-1 bg-foreground/10"
        />
      </div>
    </CardGroupCard>
  </CardGroup>
</template>
