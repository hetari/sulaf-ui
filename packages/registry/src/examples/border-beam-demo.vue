<script setup lang="ts">
import { ref } from "vue";

const revealed = ref(true);
</script>

<template>
  <div class="mx-auto flex w-full max-w-4xl flex-col gap-8 px-2 py-4">
    <section class="space-y-4">
      <p class="text-center text-xs uppercase tracking-widest text-muted-foreground">
        Always on (default)
      </p>
      <div class="grid gap-4 md:grid-cols-2">
        <BorderBeam
          class="flex min-h-36 flex-col items-center justify-center gap-1 rounded-xl border bg-card p-6 text-center"
        >
          <span class="text-sm font-medium">Default</span>
          <span class="text-xs text-muted-foreground">speed 5s · length 10% · 1px</span>
        </BorderBeam>

        <BorderBeam
          :length="18"
          :thickness="3"
          :speed="2.5"
          :delay="-1"
          color="#f472b6"
          class="flex min-h-36 flex-col items-center justify-center gap-1 rounded-xl border bg-card p-6 text-center"
        >
          <span class="text-sm font-medium">Fast &amp; thick</span>
        </BorderBeam>
      </div>
    </section>

    <section class="space-y-4">
      <p class="text-center text-xs uppercase tracking-widest text-muted-foreground">
        Multi-color beam
      </p>
      <div class="grid gap-4 md:grid-cols-2">
        <BorderBeam
          :speed="6"
          :thickness="2"
          color-mode="spectrum"
          :color="['#f87171', '#fbbf24', '#4ade80', '#22d3ee', '#60a5fa', '#a78bfa']"
          class="flex min-h-36 flex-col items-center justify-center gap-1 rounded-xl border bg-card p-6 text-center"
        >
          <span class="text-sm font-medium">Rainbow sweep</span>
        </BorderBeam>

        <BorderBeam
          :speed="4"
          :delay="-1"
          :length="12"
          :length-end="18"
          :thickness="3"
          :color="['#22d3ee', '#e879f9']"
          color-mode="comet"
          class="flex min-h-36 flex-col items-center justify-center gap-1 rounded-xl border bg-card p-6 text-center"
        >
          <span class="text-sm font-medium">Cyan → Magenta</span>
          <span class="text-xs text-muted-foreground">Two-tone comet</span>
        </BorderBeam>

        <BorderBeam
          reveal-on="hover"
          :delay="-2"
          :speed="5"
          :thickness="2"
          color-mode="spectrum"
          :color="['#f87171', '#fbbf24', '#4ade80', '#22d3ee', '#60a5fa', '#a78bfa']"
          class="flex min-h-36 flex-col items-center justify-center gap-1 rounded-xl border bg-card p-6 text-center"
        >
          <span class="text-sm font-medium">Hover rainbow</span>
        </BorderBeam>
      </div>
    </section>

    <section class="space-y-4">
      <p class="text-center text-xs uppercase tracking-widest text-muted-foreground">
        Speed / length / thickness
      </p>
      <div class="grid gap-4 md:grid-cols-3">
        <BorderBeam
          :length="6"
          :speed="2"
          color="#38bdf8"
          class="flex min-h-32 flex-col items-center justify-center rounded-xl border bg-card p-4 text-center text-sm"
        >
          Short &amp; quick
        </BorderBeam>

        <BorderBeam
          :length="30"
          :speed="10"
          color="#4ade80"
          class="flex min-h-32 flex-col items-center justify-center rounded-xl border bg-card p-4 text-center text-sm"
        >
          Long &amp; slow
        </BorderBeam>

        <BorderBeam
          :length="14"
          :thickness="3"
          color="#fbbf24"
          class="flex min-h-32 flex-col items-center justify-center rounded-xl border bg-card p-4 text-center text-sm"
        >
          3px thick
        </BorderBeam>
      </div>
    </section>

    <section class="space-y-4">
      <p class="text-center text-xs uppercase tracking-widest text-muted-foreground">
        Reveal on hover
      </p>
      <div class="grid gap-4 md:grid-cols-2">
        <BorderBeam
          reveal-on="hover"
          :thickness="2"
          color="#34d399"
          class="flex min-h-36 flex-col items-center justify-center rounded-xl border bg-card p-6 text-center"
        >
          <span class="text-sm font-medium">Hover me</span>
        </BorderBeam>

        <BorderBeam
          reveal-on="hover"
          show-on-touch
          :delay="-2"
          color="#fbbf24"
          class="flex min-h-36 flex-col items-center justify-center rounded-xl border bg-card p-6 text-center"
        >
          <span class="text-sm font-medium">Hover / touch</span>
        </BorderBeam>
      </div>
    </section>

    <section class="space-y-4">
      <p class="text-center text-xs uppercase tracking-widest text-muted-foreground">
        Reveal on press
      </p>
      <div class="grid gap-4 md:grid-cols-2">
        <BorderBeam
          reveal-on="press"
          :thickness="2"
          color="#a78bfa"
          class="flex min-h-36 select-none flex-col items-center justify-center rounded-xl border bg-card p-6 text-center active:scale-[0.99]"
        >
          <span class="text-sm font-medium">Press me</span>
        </BorderBeam>

        <BorderBeam
          reveal-on="press"
          press-scale
          :speed="3"
          color="#f87171"
          class="flex min-h-36 select-none flex-col items-center justify-center rounded-xl border bg-card p-6 text-center"
        >
          <span class="text-sm font-medium">Press &amp; scale</span>
        </BorderBeam>
      </div>
    </section>

    <section class="space-y-4">
      <p class="text-center text-xs uppercase tracking-widest text-muted-foreground">
        Theme palettes (light / dark)
      </p>
      <div class="grid gap-4 md:grid-cols-2">
        <BorderBeam
          :speed="5"
          :thickness="2"
          color-mode="spectrum"
          :color="{
            light: ['#0ea5e9', '#a855f7', '#ec4899', '#0ea5e9'],
            dark: ['#22d3ee', '#c084fc', '#fb7185', '#22d3ee'],
          }"
          class="flex min-h-36 flex-col items-center justify-center gap-1 rounded-xl border bg-card p-6 text-center"
        >
          <span class="text-sm font-medium">Spectrum per theme</span>
          <span class="text-xs text-muted-foreground">Toggle site color mode</span>
        </BorderBeam>

        <BorderBeam
          :length="14"
          :thickness="2"
          color-mode="comet"
          :color="{
            light: ['#0369a1', '#7c3aed'],
            dark: ['#67e8f9', '#f0abfc'],
          }"
          class="flex min-h-36 flex-col items-center justify-center gap-1 rounded-xl border bg-card p-6 text-center"
        >
          <span class="text-sm font-medium">Comet per theme</span>
        </BorderBeam>
      </div>
    </section>

    <section class="space-y-4">
      <p class="text-center text-xs uppercase tracking-widest text-muted-foreground">
        Controlled reveal
      </p>
      <div class="grid gap-4 md:grid-cols-2">
        <BorderBeam
          :reveal="revealed"
          :delay="-3"
          :speed="6"
          :thickness="2"
          color="#22d3ee"
          class="flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-xl border bg-card p-6 text-center"
          @click="revealed = !revealed"
        >
          <span class="text-sm font-medium">Programmatic</span>
          <span class="text-xs text-muted-foreground">Click to toggle</span>
        </BorderBeam>

        <BorderBeam
          :length="25"
          :speed="8"
          color="#4ade80"
          class="flex min-h-36 flex-col items-center justify-center rounded-xl border bg-card p-6 text-center"
        >
          <span class="text-sm font-medium">Slow &amp; long</span>
        </BorderBeam>
      </div>
    </section>
  </div>
</template>
