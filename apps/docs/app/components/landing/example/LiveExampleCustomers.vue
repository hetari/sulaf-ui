<script setup lang="ts">
import { format } from "./data";

const CUSTOMERS = [
  { name: "Lina Haddad", city: "Amman", orders: 7, spent: 612 },
  { name: "Marco Bianchi", city: "Turin", orders: 3, spent: 188 },
  { name: "Aiko Tanaka", city: "Osaka", orders: 11, spent: 940 },
  { name: "Omar Said", city: "Muscat", orders: 2, spent: 223 },
  { name: "Eva Novak", city: "Brno", orders: 5, spent: 367 },
];
const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .join("");
</script>

<template>
  <ul class="rounded-2xl bg-muted/40 p-2">
    <li v-for="person in CUSTOMERS" :key="person.name" class="flex items-center gap-3 p-2">
      <span
        aria-hidden="true"
        class="grid size-9 shrink-0 place-items-center rounded-full bg-background text-xs font-medium dark:bg-accent"
      >
        {{ initials(person.name) }}
      </span>
      <span class="min-w-0 flex-1">
        <span class="block truncate text-sm font-medium">{{ person.name }}</span>
        <span class="block text-xs text-muted-foreground">{{ person.city }}</span>
      </span>
      <span class="text-xs text-muted-foreground tabular-nums">{{ person.orders }} orders</span>
      <span class="w-14 text-end tabular-nums">{{ format.format(person.spent) }}</span>
    </li>
  </ul>
</template>
