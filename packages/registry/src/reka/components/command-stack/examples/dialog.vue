<script setup lang="ts">
import type { CommandStackProps } from "@sulaf/registry/reka/components/command-stack";
import { useEventListener } from "@vueuse/core";
import { ref } from "vue";

const props = withDefaults(defineProps<CommandStackProps>(), {
  highlightOnHover: true,
  showBreadcrumb: false,
});

const open = ref(false);
const pages = ref(["root"]);

useEventListener("keydown", (event) => {
  if (event.key === "j" && (event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    onOpenChange(!open.value);
  }
});

function onOpenChange(isOpen: boolean) {
  open.value = isOpen;
  if (isOpen) pages.value = ["root"];
}
</script>

<template>
  <Button variant="outline" @click="onOpenChange(true)">
    Open palette
    <Kbd>⌘J</Kbd>
  </Button>
  <Dialog :open="open" @update:open="onOpenChange">
    <DialogContent class="overflow-hidden p-0" :show-close-button="false">
      <DialogHeader class="sr-only">
        <DialogTitle>Command palette</DialogTitle>
        <DialogDescription>Search for a command to run.</DialogDescription>
      </DialogHeader>
      <CommandStack v-bind="props" v-model:pages="pages">
        <CommandStackInput variant="line" placeholder="Type a command..." />
        <CommandStackList>
          <CommandStackEmpty />
          <CommandStackPage value="root">
            <CommandStackGroup heading="Suggestions">
              <CommandStackItem page="theme">Change theme</CommandStackItem>
              <CommandStackItem value="profile">Profile</CommandStackItem>
              <CommandStackItem value="billing">Billing</CommandStackItem>
            </CommandStackGroup>
          </CommandStackPage>
          <CommandStackPage value="theme" label="Theme" placeholder="Pick a theme...">
            <CommandStackItem value="light">Light</CommandStackItem>
            <CommandStackItem value="dark">Dark</CommandStackItem>
            <CommandStackItem value="system">System</CommandStackItem>
          </CommandStackPage>
        </CommandStackList>
      </CommandStack>
    </DialogContent>
  </Dialog>
</template>
