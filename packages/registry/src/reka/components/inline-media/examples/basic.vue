<script setup lang="ts">
import type { InlineMediaProps } from "@sulaf/registry/reka/components/inline-media";

const props = withDefaults(defineProps<Omit<InlineMediaProps<string>, "items">>(), {
  index: undefined,
  defaultIndex: 0,
  interval: 2500,
  pauseOnHover: true,
  shape: "pill",
  variant: "default",
  transition: "blur",
  duration: 500,
  disableAnimation: false,
});

const photos = [
  "photo-1595225476474-87563907a212",
  "photo-1618384887929-16ec33fab9ef",
  "photo-1587829741301-dc798b83add3",
].map((id) => `https://images.unsplash.com/${id}?w=240&h=240&fit=crop&q=80`);
</script>

<template>
  <div class="@container w-full max-w-md">
    <p class="text-[clamp(2rem,13cqi,3.5rem)] leading-[1.1] font-medium tracking-tight">
      Tuned
      <InlineMedia v-slot="{ item }" v-bind="props" :items="photos">
        <img :src="item" alt="" />
      </InlineMedia>
      by hand, built for a <span class="text-muted-foreground">decade.</span>
    </p>
  </div>
</template>
