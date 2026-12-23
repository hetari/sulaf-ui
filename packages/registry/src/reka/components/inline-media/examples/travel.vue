<script setup lang="ts">
const towns = ["photo-1467269204594-9661b134dd2b", "photo-1519677100203-a0e668c92439"].map(
  (id) => `https://images.unsplash.com/${id}?w=160&h=160&fit=crop&q=80`,
);

const peaks = [
  "photo-1506905925346-21bda4d32df4",
  "photo-1551632811-561732d1e306",
  "photo-1464822759023-fed622ff2c3b",
].map((id) => `https://images.unsplash.com/${id}?w=160&h=160&fit=crop&q=80`);
</script>

<template>
  <div class="@container w-full max-w-lg text-center">
    <p
      class="text-[clamp(1.75rem,10cqi,3rem)] leading-[1.15] font-semibold tracking-tight text-balance"
    >
      Walk the old town
      <InlineMedia v-slot="{ item }" :items="towns" :interval="3200">
        <img :src="item" alt="" />
      </InlineMedia>
      by day, sleep above the clouds
      <InlineMedia v-slot="{ item }" :items="peaks">
        <img :src="item" alt="" />
      </InlineMedia>
      by night.
    </p>
    <p class="text-muted-foreground mt-4 text-sm">
      Ten days through Slovenia, from Ljubljana to Triglav
    </p>
  </div>
</template>
