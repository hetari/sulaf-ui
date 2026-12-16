<script setup lang="ts">
import { SaveIcon } from "@lucide/vue";
import { computed, ref } from "vue";
import { toast } from "vue-sonner";

import type { ActionBarProps } from "../types";

const props = withDefaults(defineProps<ActionBarProps>(), { open: undefined, loop: true });

const saved = ref("Sulaf");
const name = ref(saved.value);
const dirty = computed(() => name.value !== saved.value);

function discard() {
  name.value = saved.value;
  toast("Changes discarded");
}

function save() {
  saved.value = name.value;
  toast("Changes saved");
}
</script>

<template>
  <div class="flex w-full max-w-sm flex-col gap-2">
    <Label for="workspace-name">Workspace name</Label>
    <Input id="workspace-name" v-model="name" />
    <p class="text-sm text-muted-foreground">Change the name to see the bar.</p>
    <ActionBar v-bind="props" :open="dirty" @update:open="name = saved">
      <span class="px-1 text-sm font-medium">Unsaved changes</span>
      <ActionBarSeparator />
      <ActionBarGroup>
        <ActionBarItem variant="ghost" @select="discard">Discard</ActionBarItem>
        <ActionBarItem variant="default" @select="save"><SaveIcon /> Save</ActionBarItem>
      </ActionBarGroup>
    </ActionBar>
  </div>
</template>
