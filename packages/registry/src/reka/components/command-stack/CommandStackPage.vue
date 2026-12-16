<script setup lang="ts">
import { computed, watchEffect } from "vue";

import { injectCommandStackContext, provideCommandStackPageContext } from "./context";
import type { CommandStackPageProps } from "./types";

const props = defineProps<CommandStackPageProps>();

const { activePage, registerPage } = injectCommandStackContext();

const isActive = computed(() => activePage.value === props.value);

watchEffect((onCleanup) => {
  if (props.label === undefined && props.placeholder === undefined) return;
  onCleanup(registerPage(props.value, { label: props.label, placeholder: props.placeholder }));
});

provideCommandStackPageContext({
  value: props.value,
  selectionMode: computed(() => props.selectionMode),
});
</script>

<template>
  <slot v-if="isActive" />
</template>
