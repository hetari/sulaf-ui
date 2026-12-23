<script setup lang="ts">
const covers = [
  "photo-1506905925346-21bda4d32df4",
  "photo-1507525428034-b723cf961d3e",
  "photo-1464822759023-fed622ff2c3b",
].map((id) => `https://images.unsplash.com/${id}?w=160&h=220&fit=crop&q=80`);
</script>

<template>
  <div class="@container w-full max-w-md text-center">
    <p class="text-[clamp(2.5rem,18cqi,4.5rem)] leading-[1.05] font-semibold tracking-tight">
      Teo
      <InlineMedia v-slot="{ item }" :items="covers" shape="portrait">
        <img :src="item" alt="" />
      </InlineMedia>
      <br />
      Lindqvist
    </p>
    <p class="text-muted-foreground mt-4">New album Low Tide out 6 March</p>
  </div>
</template>
