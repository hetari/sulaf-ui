<script setup lang="ts">
import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import { buttonVariants } from "@sulaf/ui/components/ui/button";
import { reactiveOmit } from "@vueuse/core";
import { cn } from "cn";
import type { PaginationListItemProps } from "reka-ui";
import { PaginationListItem } from "reka-ui";
import type { HTMLAttributes } from "vue";

const props = withDefaults(
  defineProps<
    PaginationListItemProps & {
      size?: ButtonVariants["size"];
      class?: HTMLAttributes["class"];
      isActive?: boolean;
    }
  >(),
  {
    size: "icon",
  },
);

const delegatedProps = reactiveOmit(props, "class", "size", "isActive");
</script>

<template>
  <PaginationListItem
    data-slot="pagination-item"
    v-bind="delegatedProps"
    :class="
      cn(
        buttonVariants({
          variant: isActive ? 'outline' : 'ghost',
          size,
        }),
        props.class,
      )
    "
  >
    <slot />
  </PaginationListItem>
</template>
