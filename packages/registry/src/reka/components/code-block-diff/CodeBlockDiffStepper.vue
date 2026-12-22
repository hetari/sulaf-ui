<script setup lang="ts">
import { ChevronLeftIcon, ChevronRightIcon } from "@lucide/vue";
import NumberFlow from "@number-flow/vue";
import { Button } from "@sulaf/ui/components/ui/button";
import {
  Stepper,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperTitle,
  StepperTrigger,
} from "@sulaf/ui/components/ui/stepper";
import { cn } from "@sulaf/ui/lib/utils";
import { reactiveOmit } from "@vueuse/core";
import { useForwardProps } from "reka-ui";
import { computed } from "vue";

import { injectCodeBlockDiff } from "./context";
import type { CodeBlockDiffStepperEmits, CodeBlockDiffStepperProps } from "./types";

const props = withDefaults(defineProps<CodeBlockDiffStepperProps>(), {
  // Reka locks the steps ahead by default. A reader may jump to any version.
  linear: false,
  previousLabel: "Previous step",
  nextLabel: "Next step",
  announce: undefined,
});
const emit = defineEmits<CodeBlockDiffStepperEmits>();

const forwarded = useForwardProps(reactiveOmit(props, "class", "previousLabel", "nextLabel"));

const { steps, step, disableAnimation, goTo } = injectCodeBlockDiff();
const current = computed(() => steps.value[step.value - 1]);
const words = computed(() => current.value?.title?.split(" ") ?? []);

function select(next: number | undefined) {
  if (next !== undefined) goTo(next);
  emit("update:modelValue", next);
}

// Words fade in one after the other. They hold their place, so nothing beside them moves.
const fade = computed(
  () =>
    !disableAnimation.value &&
    "animate-in fade-in-0 fill-mode-backwards duration-500 motion-reduce:animate-none",
);
</script>

<template>
  <div
    data-slot="code-block-diff-stepper"
    :class="cn('flex shrink-0 flex-col gap-1 border-b px-3 py-2 font-sans', props.class)"
  >
    <div class="flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon-sm"
        class="aria-disabled:opacity-50 pointer-coarse:size-11"
        :aria-label="props.previousLabel"
        :aria-disabled="step === 1"
        @click="select(step - 1)"
      >
        <ChevronLeftIcon class="rtl:rotate-180" />
      </Button>

      <Stepper v-bind="forwarded" :model-value="step" class="flex-1" @update:model-value="select">
        <StepperItem v-for="(entry, index) in steps" :key="index" :step="index + 1" class="flex-1">
          <StepperTrigger class="w-full py-2.5 pointer-coarse:py-5">
            <StepperIndicator
              class="h-1.5 w-full bg-muted group-data-[state=active]:bg-primary group-data-[state=completed]:bg-primary/40 forced-colors:border"
            />
            <StepperTitle class="sr-only">{{ entry.title ?? `Step ${index + 1}` }}</StepperTitle>
            <StepperDescription v-if="entry.description" class="sr-only">
              {{ entry.description }}
            </StepperDescription>
          </StepperTrigger>
        </StepperItem>
      </Stepper>

      <!-- Reka announces "Step 2 of 3", so the counter is for the eye only. -->
      <span aria-hidden="true" class="text-xs text-muted-foreground tabular-nums" dir="ltr">
        <NumberFlow :value="step" :animated="!disableAnimation" /> / {{ steps.length }}
      </span>

      <Button
        variant="ghost"
        size="icon-sm"
        class="aria-disabled:opacity-50 pointer-coarse:size-11"
        :aria-label="props.nextLabel"
        :aria-disabled="step === steps.length"
        @click="select(step + 1)"
      >
        <ChevronRightIcon class="rtl:rotate-180" />
      </Button>
    </div>

    <!-- The box stays when a step has no text, so that screen readers hear the next one. -->
    <div aria-live="polite" class="text-start">
      <div v-if="current?.title || current?.description" :key="step" class="px-1 pb-1">
        <p v-if="current.title" class="text-sm font-medium text-foreground">
          <template v-for="(word, index) in words" :key="index">
            <span :class="fade" :style="{ animationDelay: `${index * 40}ms` }">{{ word }}</span>
            {{ " " }}
          </template>
        </p>
        <p
          v-if="current.description"
          :class="cn('text-xs text-muted-foreground', fade)"
          :style="{ animationDelay: `${words.length * 40}ms` }"
        >
          {{ current.description }}
        </p>
      </div>
    </div>
  </div>
</template>
