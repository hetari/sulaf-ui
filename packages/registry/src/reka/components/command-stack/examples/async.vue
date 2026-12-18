<script setup lang="ts">
import type { CommandStackProps } from "@sulaf/registry/reka/components/command-stack";
import { promiseTimeout } from "@vueuse/core";
import { ref, watch } from "vue";

const props = withDefaults(defineProps<CommandStackProps>(), {
  highlightOnHover: true,
  showBreadcrumb: false,
});

const pages = ref(["root"]);
const repos = ref<string[]>([]);
const loading = ref(false);

// Load the repositories the first time their page opens.
watch(
  () => pages.value.at(-1),
  async (page) => {
    if (page !== "repos" || repos.value.length) return;
    loading.value = true;
    await promiseTimeout(1200);
    repos.value = ["reka-ui", "shadcn-vue", "vueuse", "sulaf"];
    loading.value = false;
  },
);
</script>

<template>
  <CommandStack v-bind="props" v-model:pages="pages" class="w-80 rounded-2xl border shadow-lg">
    <CommandStackBreadcrumb />
    <CommandStackInput placeholder="Search..." />
    <CommandStackList>
      <CommandStackEmpty />
      <CommandStackPage value="root">
        <CommandStackItem page="repos">Repositories</CommandStackItem>
      </CommandStackPage>
      <CommandStackPage value="repos" label="Repositories" placeholder="Search repositories...">
        <CommandStackLoading v-if="loading" />
        <CommandStackItem v-for="repo in repos" :key="repo" :value="repo">
          {{ repo }}
        </CommandStackItem>
      </CommandStackPage>
    </CommandStackList>
  </CommandStack>
</template>
