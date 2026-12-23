<script setup lang="ts">
/* oxlint-disable no-useless-escape -- a plain closing script tag would end this block */
import type {
  CodeBlockDiffProps,
  CodeBlockDiffStep,
} from "@sulaf/registry/reka/components/code-block-diff";
import { ref } from "vue";

const props = withDefaults(defineProps<Omit<CodeBlockDiffProps, "steps" | "step">>(), {
  language: "vue",
  defaultStep: 1,
  disableAnimation: false,
  variant: "default",
  size: "default",
});

const step = ref(props.defaultStep);

const steps: CodeBlockDiffStep[] = [
  {
    title: "Start with a button",
    description: "It shows a number that never changes.",
    code: `<template>
  <button>Count: 0</button>
</template>`,
  },
  {
    title: "Add the state",
    description: "A ref holds the number, and the template reads it.",
    code: `<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
<\/script>

<template>
  <button>Count: {{ count }}</button>
</template>`,
  },
  {
    title: "Handle the click",
    description: "One listener on the button adds one.",
    code: `<script setup lang="ts">
import { ref } from "vue";

const count = ref(0);
<\/script>

<template>
  <button @click="count++">Count: {{ count }}</button>
</template>`,
  },
  {
    title: "Keep it after a reload",
    description: "useStorage replaces ref and saves the number.",
    code: `<script setup lang="ts">
import { useStorage } from "@vueuse/core";

const count = useStorage("count", 0);
<\/script>

<template>
  <button @click="count++">Count: {{ count }}</button>
</template>`,
  },
];
</script>

<template>
  <CodeBlockDiff v-model:step="step" v-bind="props" :steps="steps" class="w-full max-w-xl">
    <CodeBlockDiffStepper />
    <CodeBlockDiffContent line-numbers />
  </CodeBlockDiff>
</template>
