<script setup lang="ts">
import { siteConfig } from "~/lib/siteConfig";

/*
 * The social card, after the landing hero and the dark theme of `design/DESIGN.md`. The image
 * renderer has no theme, so the colors are the values of the dark tokens.
 */
const props = withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    /** Registry id, such as `reka/rating`. Shows the command that installs it. */
    item?: string;
  }>(),
  {
    title: "Vue components that live in your repo",
    description: "A shadcn-vue registry of components, blocks, hooks and themes.",
    item: undefined,
  },
);

const { host } = new URL(siteConfig.url);

const titleSize = computed(() => {
  if (props.title.length <= 20) return "text-[96px]";
  return props.title.length <= 44 ? "text-[80px]" : "text-[64px]";
});
</script>

<template>
  <div class="relative flex size-full bg-[#0C0C0C] font-[Geist] text-[#E0E0E0]">
    <!-- The hero dots, coarser than on the page so that they survive a small preview. -->
    <div
      class="absolute inset-0 flex"
      :style="{
        backgroundImage: 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 1.5px, transparent 2px)',
        backgroundSize: '10px 10px',
        maskImage: 'linear-gradient(to bottom, transparent, #000 25%, #000 65%, transparent)',
      }"
    />

    <div class="absolute inset-0 flex flex-col justify-between p-16">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-4">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="40" height="40">
            <path
              d="M200 0A40 40 0 0 1 160 40H80A40 40 0 0 0 40 80H160A40 40 0 0 1 200 120A80 80 0 0 1 120 200H0A40 40 0 0 1 40 160H120A40 40 0 0 0 160 120H40A40 40 0 0 1 0 80A80 80 0 0 1 80 0Z"
              fill="#41B883"
            />
          </svg>
          <div class="text-[32px] font-medium tracking-[-0.01em]">Sulaf</div>
        </div>
        <div class="flex gap-2 rounded-2xl bg-[#222222] px-5 py-2 text-[22px]">
          <div class="text-[#919191]">shadcn-vue registry</div>
          <div>Free, MIT licensed</div>
        </div>
      </div>

      <div class="flex flex-col gap-6">
        <div
          class="max-w-[900px] leading-[1.02] font-medium tracking-[-0.03em] text-balance"
          :class="titleSize"
        >
          {{ title }}
        </div>
        <div class="line-clamp-3 max-w-[940px] text-[28px] leading-[1.45] text-[#919191]">
          {{ description }}
        </div>
      </div>

      <div class="flex">
        <div
          style="font-family: &quot;Geist Mono&quot;"
          class="flex rounded-3xl bg-[#111111] px-7 py-4 text-[24px] text-[#919191]"
          :style="{ boxShadow: 'inset 0 0 2px rgba(255, 255, 255, 0.16)' }"
        >
          <template v-if="item">
            <div>npx shadcn-vue@latest add {{ host }}/r/</div>
            <div class="text-[#45BE8B]">{{ item }}</div>
            <div>.json</div>
          </template>
          <div v-else>{{ host }}</div>
        </div>
      </div>
    </div>
  </div>
</template>
