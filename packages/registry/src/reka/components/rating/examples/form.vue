<script setup lang="ts">
import type { RatingProps } from "@sulaf/registry/reka/components/rating";
import { Button } from "@sulaf/ui/components/ui/button";
import { ref } from "vue";

const props = withDefaults(defineProps<RatingProps>(), {
  name: "score",
  required: true,
  hoverable: true,
  loop: true,
});

const sent = ref("");

function onSubmit(event: Event) {
  const name = props.name!;
  const value = new FormData(event.target as HTMLFormElement).get(name);
  sent.value = `${name}=${value}`;
}
</script>

<template>
  <form class="flex flex-col items-center gap-3" @submit.prevent="onSubmit">
    <Rating v-bind="props" :key="props.defaultValue" aria-label="Score" />
    <Button type="submit" size="sm">Send rating</Button>
    <p v-if="sent" class="text-xs text-muted-foreground">Sent: {{ sent }}</p>
  </form>
</template>
