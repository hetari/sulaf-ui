<script setup lang="ts">
import type { ListboxProps } from "@sulaf/registry/reka/components/listbox";
import { Button } from "@sulaf/ui/components/ui/button";
import { ref } from "vue";

const props = withDefaults(defineProps<ListboxProps>(), { name: "plan", defaultValue: "free" });

const sent = ref("");

function onSubmit(event: Event) {
  sent.value = String(new FormData(event.target as HTMLFormElement).get(props.name));
}
</script>

<template>
  <form class="flex max-w-xs flex-col gap-3" @submit.prevent="onSubmit">
    <Listbox v-bind="props">
      <ListboxContent>
        <ListboxItem value="free">Free</ListboxItem>
        <ListboxItem value="pro">Pro</ListboxItem>
        <ListboxItem value="team">Team</ListboxItem>
      </ListboxContent>
    </Listbox>
    <Button type="submit" size="sm" class="self-start">Save plan</Button>
    <p v-if="sent" class="text-muted-foreground text-xs">Sent: {{ props.name }}={{ sent }}</p>
  </form>
</template>
