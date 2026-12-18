<script setup lang="ts">
import {
  Calculator,
  Calendar,
  CircleCheck,
  FileTextIcon,
  LinkIcon,
  ListIcon,
  PaperclipIcon,
  TagIcon,
  WrapTextIcon,
} from "@lucide/vue";

import type { DataGridVariantIconProps } from "./types";

defineProps<DataGridVariantIconProps>();
</script>

<template>
  <Calculator v-if="variant === 'number'" aria-hidden="true" />
  <Calendar v-else-if="variant === 'date'" aria-hidden="true" />
  <CircleCheck v-else-if="variant === 'boolean'" aria-hidden="true" />
  <LinkIcon v-else-if="variant === 'url'" aria-hidden="true" />
  <ListIcon v-else-if="variant === 'select'" aria-hidden="true" />
  <TagIcon v-else-if="variant === 'multi-select'" aria-hidden="true" />
  <PaperclipIcon v-else-if="variant === 'file'" aria-hidden="true" />
  <WrapTextIcon v-else-if="variant === 'long-text'" aria-hidden="true" />
  <FileTextIcon v-else aria-hidden="true" />
</template>
