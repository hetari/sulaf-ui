<script setup lang="ts">
import { Button } from "@sulaf/ui/components/ui/button";
import { ref } from "vue";

const index = ref(0);
const places = [
  { id: "photo-1519677100203-a0e668c92439", name: "Old town bridge" },
  { id: "photo-1507525428034-b723cf961d3e", name: "Beach at sunset" },
  { id: "photo-1464822759023-fed622ff2c3b", name: "Mountain valley" },
];
</script>

<template>
  <div class="flex flex-col items-center gap-4">
    <p class="text-4xl font-semibold tracking-tight">
      Next stop
      <InlineMedia
        v-slot="{ item }"
        v-model:index="index"
        :items="places"
        :interval="0"
        :label="places[index]!.name"
        shape="pill"
        transition="slide"
      >
        <img :src="`https://images.unsplash.com/${item.id}?w=320&h=160&fit=crop&q=80`" alt="" />
      </InlineMedia>
    </p>
    <Button variant="outline" size="sm" @click="index = (index + 1) % places.length">
      Next place
    </Button>
  </div>
</template>
