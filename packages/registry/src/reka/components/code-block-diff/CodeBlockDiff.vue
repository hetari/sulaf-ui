<script setup lang="ts">
import { CodeBlock } from "@sulaf/ui/components/ui/code-block";
import { clamp } from "@vueuse/core";
import { computed } from "vue";

import { provideCodeBlockDiff } from "./context";
import { diffSteps } from "./diffSteps";
import type { CodeBlockDiffEmits, CodeBlockDiffProps } from "./types";

const props = withDefaults(defineProps<CodeBlockDiffProps>(), {
  language: "text",
  step: undefined,
  defaultStep: 1,
  variant: "default",
  size: "default",
});
defineEmits<CodeBlockDiffEmits>();
defineSlots<{
  /** The parts of the block. `code` is the code of the step on screen, such as for a copy button. */
  default?: (props: { step: number; totalSteps: number; code: string }) => unknown;
}>();

const model = defineModel<number | undefined>("step", { default: undefined });
const inRange = (step: number) => clamp(step, 1, Math.max(props.steps.length, 1));
const step = computed(() => inRange(model.value ?? props.defaultStep));

const allRows = computed(() => diffSteps(props.steps.map((entry) => entry.code)));

provideCodeBlockDiff({
  steps: computed(() => props.steps),
  language: computed(() => props.language),
  step,
  rows: computed(() => allRows.value[step.value - 1] ?? []),
  disableAnimation: computed(() => props.disableAnimation),
  goTo: (next) => (model.value = inRange(next)),
});
</script>

<template>
  <CodeBlock :data-step="step" :variant="props.variant" :size="props.size" :class="props.class">
    <slot
      :step="step"
      :total-steps="props.steps.length"
      :code="props.steps[step - 1]?.code ?? ''"
    />
  </CodeBlock>
</template>
