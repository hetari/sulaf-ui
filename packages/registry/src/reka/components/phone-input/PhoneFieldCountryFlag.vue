<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";

import type { PhoneFieldCountryFlagProps } from "./types";
import { getFlagUnicode } from "./utils";

const props = defineProps<PhoneFieldCountryFlagProps>();
</script>

<template>
  <span
    data-slot="phone-input-flag"
    :role="props.alt ? 'img' : undefined"
    :aria-label="props.alt || undefined"
    :aria-hidden="props.alt ? undefined : true"
    :class="cn('text-xl leading-none', props.class)"
  >
    {{ getFlagUnicode(props.countryCode) }}
  </span>
</template>
