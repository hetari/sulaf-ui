<script setup lang="ts">
import type { CardGroupProps } from "@sulaf/registry/reka/components/card-group";

const props = withDefaults(defineProps<CardGroupProps>(), {
  variant: "wallet",
  gap: 36,
  expandedGap: 52,
  expandOnHover: true,
  selectable: true,
});

const contacts = [
  { name: "Noor Ali", role: "Architect", email: "noor@north.studio", tone: "chart-3" },
  { name: "Sami Karim", role: "Photographer", email: "sami@karim.photo", tone: "chart-2" },
  { name: "Lina Saleh", role: "Accountant", email: "lina@ledger.co", tone: "chart-4" },
  { name: "Omar Haddad", role: "Product designer", email: "omar@haddad.design", tone: "chart-1" },
] as const;
</script>

<template>
  <CardGroup v-bind="props">
    <CardGroupCard
      v-for="contact in contacts"
      :key="contact.email"
      :tone="contact.tone"
      class="justify-start"
    >
      <div class="flex items-baseline justify-between gap-3">
        <p class="truncate text-sm font-medium">{{ contact.name }}</p>
        <p class="shrink-0 text-xs text-muted-foreground">{{ contact.role }}</p>
      </div>
      <p class="truncate text-xs text-muted-foreground">{{ contact.email }}</p>
    </CardGroupCard>
  </CardGroup>
</template>
