<script setup lang="ts">
import { buttonVariants } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { AlertDialogActionProps } from "reka-ui";
import { AlertDialogAction } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = defineProps<AlertDialogActionProps & { class?: HTMLAttributes["class"] }>();

const delegatedProps = reactiveOmit(props, "class");
</script>

<template>
  <AlertDialogAction v-bind="delegatedProps" :class="cn(buttonVariants(), props.class)">
    <slot />
  </AlertDialogAction>
</template>
