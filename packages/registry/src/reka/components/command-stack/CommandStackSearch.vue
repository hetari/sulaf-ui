<script setup lang="ts">
import { useCommand } from "@sulaf/ui/components/ui/command";
import { syncRef } from "@vueuse/core";
import { toRef } from "vue";

import { injectCommandStackContext } from "./context";

// `Command` keeps the search text that filters the items. This part ties it to the
// stack search, so the stack can read, set and clear it.
const { search } = injectCommandStackContext();
const { filterState } = useCommand();

syncRef(search, toRef(filterState, "search"));
</script>

<template>
  <span hidden />
</template>
