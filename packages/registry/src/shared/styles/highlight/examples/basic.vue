<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { computed } from "vue";

const props = withDefaults(
  defineProps<{
    /** The sentence to search. */
    text?: string;
    /** The words to mark, split by commas. */
    search?: string;
    /** A soft pill, or a hand-drawn line. */
    variant?: "pill" | "squiggle";
    /** The color of the mark. */
    color?: "primary" | "info" | "success" | "warning" | "destructive";
    /** Marks only words with the same upper and lower case. */
    caseSensitive?: boolean;
  }>(),
  {
    text: "Highlight marks search results and short phrases inside a sentence.",
    search: "search results, short phrases",
    variant: "pill",
    color: "primary",
    caseSensitive: false,
  },
);

/** Lower-cases letter by letter and keeps each length, so offsets still fit the text ("İ"). */
const fold = (value: string) =>
  props.caseSensitive
    ? value
    : Array.from(value, (char) => {
        const lower = char.toLowerCase();
        return lower.length === char.length ? lower : char;
      }).join("");

/** Cuts the text around each match of a term: text, match, text. */
function cut(text: string, term: string): string[] {
  const at = fold(text).indexOf(fold(term));
  if (at < 0) return [text];
  const end = at + term.length;
  return [text.slice(0, at), text.slice(at, end), ...cut(text.slice(end), term)];
}

/** The text in pieces. The pieces at odd places are the matches. */
const parts = computed(() =>
  props.search
    .split(",")
    .map((term) => term.trim())
    .filter(Boolean)
    // The longest first, so that "highlighter" wins over "high".
    .sort((a, b) => b.length - a.length)
    .reduce(
      (pieces, term) => pieces.flatMap((piece, index) => (index % 2 ? [piece] : cut(piece, term))),
      [props.text],
    ),
);
</script>

<template>
  <p class="max-w-md text-center leading-8 wrap-anywhere">
    <template v-for="(part, index) in parts" :key="index">
      <mark
        v-if="index % 2"
        :class="
          cn(
            props.variant === 'squiggle' ? 'highlight-squiggle' : 'highlight',
            props.color === 'info' && 'highlight-info-foreground',
            props.color === 'success' && 'highlight-success-foreground',
            props.color === 'warning' && 'highlight-warning-foreground',
            props.color === 'destructive' && 'highlight-destructive',
          )
        "
        >{{ part }}</mark
      >
      <template v-else>{{ part }}</template>
    </template>
  </p>
</template>
