<script setup lang="ts">
import { ImageZoom } from "@sulaf/registry/reka/components/image-zoom";

const nodes = [
  { x: 10, label: "Browser" },
  { x: 170, label: "API" },
  { x: 330, label: "Database" },
];
</script>

<template>
  <ImageZoom label="Enlarged diagram" class="max-w-md">
    <svg
      viewBox="0 0 440 100"
      role="img"
      aria-label="The browser calls the API, which reads the database"
      class="w-full rounded-lg bg-muted p-2 text-foreground"
    >
      <path d="M110 50h60M270 50h60" class="stroke-muted-foreground" />
      <g v-for="node in nodes" :key="node.label">
        <rect
          :x="node.x"
          y="25"
          width="100"
          height="50"
          rx="8"
          class="fill-background stroke-border"
        />
        <text :x="node.x + 50" y="55" text-anchor="middle" class="fill-current text-sm">
          {{ node.label }}
        </text>
      </g>
    </svg>
  </ImageZoom>
</template>
