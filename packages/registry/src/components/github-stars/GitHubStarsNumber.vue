<script setup lang="ts">
import { computed } from "vue";

import {
  type CreateNumberFormatterOptions,
  type NumberFormatter,
  SlidingNumber,
  formatterDiffersFromPlain,
} from "../sliding-number";
import { useGitHubStarsContext } from "./useGitHubStars";

const props = withDefaults(
  defineProps<{
    padStart?: boolean;
    thousandSeparator?: string;
    formatter?: NumberFormatter;
    formatOptions?: CreateNumberFormatterOptions;
  }>(),
  {
    padStart: true,
    thousandSeparator: undefined,
    formatter: undefined,
    formatOptions: undefined,
  },
);

const { stars, setDisplayStars, isComplete, formatter: contextFormatter } = useGitHubStarsContext();

const resolvedFormatter = computed(() => props.formatter ?? contextFormatter.value);

const usesFormattedDisplay = computed(() => {
  const format = resolvedFormatter.value;
  if (!format) return false;
  return formatterDiffersFromPlain(format, stars.value);
});

const showFormatted = computed(() => usesFormattedDisplay.value && isComplete.value);

const visibleText = computed(() => {
  const format = resolvedFormatter.value;
  if (!format) return String(stars.value);
  return format(stars.value);
});

const label = computed(() => `${visibleText.value} GitHub stars`);
</script>

<template>
  <span :aria-label="label">
    <span
      v-if="showFormatted"
      data-slot="github-stars-number-formatted"
      class="[font-variant-numeric:tabular-nums]"
    >
      {{ visibleText }}
    </span>
    <SlidingNumber
      v-else
      :number="stars"
      :from-number="0"
      :pad-start="padStart"
      :thousand-separator="thousandSeparator"
      :formatter="resolvedFormatter"
      :format-options="formatOptions"
      class="[font-variant-numeric:tabular-nums]"
      @number-change="setDisplayStars"
    />
  </span>
</template>
