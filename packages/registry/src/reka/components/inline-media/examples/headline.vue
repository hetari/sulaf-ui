<script setup lang="ts">
const spaces = [
  "photo-1600585154340-be6161a56a0c",
  "photo-1497366216548-37526070297c",
  "photo-1486406146926-c627a92ad1ab",
].map((id) => `https://images.unsplash.com/${id}?w=320&h=160&fit=crop&q=80`);

const people = [
  "photo-1580489944761-15a19d654956",
  "photo-1507003211169-0a1dd7228f2d",
  "photo-1494790108377-be9c29b29330",
].map((id) => `https://images.unsplash.com/${id}?w=160&h=160&fit=crop&crop=faces&q=80`);
</script>

<template>
  <div class="@container w-full max-w-md">
    <p class="text-[clamp(1.75rem,11cqi,3rem)] leading-[1.1] font-medium tracking-tight">
      We design offices
      <InlineMedia v-slot="{ item }" :items="spaces" shape="pill" :interval="3000">
        <img :src="item" alt="" />
      </InlineMedia>
      that people
      <InlineMedia v-slot="{ item }" :items="people" shape="circle" :interval="2200">
        <img :src="item" alt="" />
      </InlineMedia>
      actually want to come back to.
    </p>
  </div>
</template>
