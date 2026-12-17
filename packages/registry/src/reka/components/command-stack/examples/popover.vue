<script setup lang="ts">
import { ListFilter } from "@lucide/vue";
import type {
  CommandStackProps,
  CommandStackValue,
} from "@sulaf/registry/reka/components/command-stack";
import { ref, watch } from "vue";

const props = withDefaults(defineProps<CommandStackProps>(), {
  highlightOnHover: true,
  showBreadcrumb: false,
});

const open = ref(false);
const pages = ref(["root"]);
const value = ref<CommandStackValue>({ status: ["open"] });

// The stack goes back to the first page when the popover closes.
watch(open, (isOpen) => {
  if (!isOpen) pages.value = ["root"];
});
</script>

<template>
  <Popover v-model:open="open">
    <PopoverTrigger as-child>
      <Button variant="outline"><ListFilter />Filter</Button>
    </PopoverTrigger>
    <PopoverContent class="w-64 p-0" align="start">
      <CommandStack v-bind="props" v-model="value" v-model:pages="pages">
        <CommandStackBreadcrumb />
        <CommandStackInput placeholder="Filter..." />
        <CommandStackList>
          <CommandStackEmpty />
          <CommandStackPage value="root">
            <CommandStackItem page="status">Status</CommandStackItem>
            <CommandStackItem page="labels">Labels</CommandStackItem>
          </CommandStackPage>
          <CommandStackPage
            value="status"
            label="Status"
            placeholder="Filter status..."
            selection-mode="single"
          >
            <CommandStackItem value="open">Open</CommandStackItem>
            <CommandStackItem value="closed">Closed</CommandStackItem>
            <CommandStackItem value="draft">Draft</CommandStackItem>
          </CommandStackPage>
          <CommandStackPage
            value="labels"
            label="Labels"
            placeholder="Filter labels..."
            selection-mode="multiple"
          >
            <CommandStackItem value="bug">Bug</CommandStackItem>
            <CommandStackItem value="feature">Feature</CommandStackItem>
            <CommandStackItem value="docs">Docs</CommandStackItem>
          </CommandStackPage>
        </CommandStackList>
      </CommandStack>
    </PopoverContent>
  </Popover>
</template>
