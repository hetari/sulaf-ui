<script setup lang="ts">
import type { CodeEditorProps } from "@sulaf/registry/reka/components/code-editor";
import { CodeEditor } from "@sulaf/registry/reka/components/code-editor";
import { ref } from "vue";

const props = withDefaults(defineProps<Omit<CodeEditorProps, "modelValue">>(), {
  language: "json",
  label: "Config",
  copyable: false,
  tabSize: 2,
});

const config = ref(`{
  "name": "my-app",
  "port": 3000
}`);
</script>

<template>
  <CodeEditor v-model="config" v-bind="props" class="w-full max-w-sm" />
</template>
