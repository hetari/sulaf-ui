<script setup lang="ts">
import {
  CodeBlockContent,
  CodeBlockLine,
  CodeBlockToken,
  useHighlightedCode,
} from "@sulaf/ui/components/ui/code-block";
import { cn } from "@sulaf/ui/lib/utils";
import { usePreferredReducedMotion } from "@vueuse/core";
import { computed } from "vue";

import { injectCodeBlockDiff } from "./context";
import type { CodeBlockDiffContentProps } from "./types";

const props = withDefaults(defineProps<CodeBlockDiffContentProps>(), { startLine: 1 });

const { steps, language, step, rows, disableAnimation } = injectCodeBlockDiff();

// Each version is colored as a whole, so a changed line keeps the grammar of its own code.
const tokens = useHighlightedCode(() => steps.value[step.value - 1]?.code ?? "", language);
const oldTokens = useHighlightedCode(() => steps.value[step.value - 2]?.code ?? "", language);

const lines = computed(() => {
  let changed = 0;
  return rows.value.map((row) => ({
    ...row,
    tokens: (row.type === "removed" ? oldTokens : tokens).value[row.index] ?? [],
    // New lines open one after the other. A long change does not wait longer than 8 lines.
    delay: row.type === "added" ? Math.min(changed++, 8) * 30 : 0,
  }));
});

const reducedMotion = usePreferredReducedMotion();
const still = computed(() => disableAnimation.value || reducedMotion.value === "reduce");

// A line opens or closes its own height, so the lines around it glide to their new place.
function resize(element: Element, opening: boolean, done: () => void) {
  const line = element as HTMLElement;
  // A closing line must not count, or the numbers below it wait until it is gone.
  if (!opening) line.style.counterIncrement = "none";
  if (still.value || !line.animate) return done();

  const open = { height: `${line.offsetHeight}px`, minHeight: "0px", opacity: 1 };
  const closed = { height: "0px", minHeight: "0px", opacity: 0 };
  line.style.overflow = "clip";
  const animation = line.animate(opening ? [closed, open] : [open, closed], {
    // A line leaves faster than it arrives.
    duration: opening ? 450 : 300,
    delay: opening ? Number(line.dataset.delay) : 0,
    easing: "cubic-bezier(.65,0,.25,1)",
    fill: opening ? "backwards" : "forwards",
  });
  animation.onfinish = () => {
    if (opening) line.style.overflow = "";
    done();
  };
}

const marks = {
  default: "",
  added:
    "bg-success-foreground/10 shadow-[inset_0.1875rem_0_0_var(--success-foreground)] after:text-success-foreground",
  removed: "shadow-[inset_0.1875rem_0_0_var(--destructive)]",
};
</script>

<template>
  <CodeBlockContent
    :wrap="props.wrap"
    :line-numbers="props.lineNumbers"
    :start-line="props.startLine"
    :class="props.class"
  >
    <TransitionGroup
      :css="false"
      @enter="(element, done) => resize(element, true, done)"
      @leave="(element, done) => resize(element, false, done)"
    >
      <CodeBlockLine
        v-for="line in lines"
        :key="line.id"
        :variant="line.type"
        :data-delay="line.delay"
        :class="
          cn(!still && 'transition-[background-color,box-shadow] duration-500', marks[line.type])
        "
      >
        <CodeBlockToken v-for="(token, at) in line.tokens" :key="at" :token="token" />
      </CodeBlockLine>
    </TransitionGroup>
  </CodeBlockContent>
</template>
