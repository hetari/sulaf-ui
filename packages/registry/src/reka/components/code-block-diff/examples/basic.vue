<script setup lang="ts">
import type {
  CodeBlockDiffProps,
  CodeBlockDiffStep,
} from "@sulaf/registry/reka/components/code-block-diff";

const props = withDefaults(defineProps<Omit<CodeBlockDiffProps, "steps" | "step">>(), {
  language: "ts",
  defaultStep: 1,
  disableAnimation: false,
  variant: "default",
  size: "default",
});

const steps: CodeBlockDiffStep[] = [
  {
    title: "Before",
    description: "The price is a string that the code joins by hand.",
    code: `export function price(amount: number) {
  return "$" + amount;
}`,
  },
  {
    title: "After",
    description: "Intl.NumberFormat adds the symbol and the decimals.",
    code: `const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function price(amount: number) {
  return usd.format(amount);
}`,
  },
];
</script>

<template>
  <CodeBlockDiff
    :key="props.defaultStep"
    v-slot="{ code }"
    v-bind="props"
    :steps="steps"
    class="w-full max-w-xl"
  >
    <CodeBlockHeader class="pb-2">
      <CodeBlockTitle>price.ts</CodeBlockTitle>
      <CodeBlockActions>
        <CodeBlockCopyButton :value="code" class="pointer-coarse:size-11" />
      </CodeBlockActions>
    </CodeBlockHeader>
    <CodeBlockDiffStepper class="border-t" />
    <CodeBlockDiffContent line-numbers />
  </CodeBlockDiff>
</template>
