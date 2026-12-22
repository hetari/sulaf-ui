<script setup lang="ts">
/* oxlint-disable no-useless-escape -- a plain closing script tag would end this block */
import type { CodeEditorProps } from "@sulaf/registry/reka/components/code-editor";
import { CodeEditor } from "@sulaf/registry/reka/components/code-editor";
import { ref } from "vue";

const props = withDefaults(defineProps<Omit<CodeEditorProps, "modelValue">>(), {
  language: "vue",
  title: "Counter.vue",
  readonly: false,
  copyable: true,
  tabSize: 2,
});

const code = ref(`<script setup>
import { ref } from "vue";

const count = ref(0);
<\/script>

<template>
  <button @click="count++">Count: {{ count }}</button>
</template>`);
</script>

<template>
  <CodeEditor v-model="code" v-bind="props" class="w-full max-w-xl" />
</template>
