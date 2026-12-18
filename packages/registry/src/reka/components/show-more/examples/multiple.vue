<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue";
import type { ShowMoreButtonProps, ShowMoreProps } from "@sulaf/registry/reka/components/show-more";
import { reactiveOmit } from "@vueuse/core";

type DemoProps = ShowMoreProps & ShowMoreButtonProps & {};

const props = withDefaults(defineProps<DemoProps>(), {
  type: "multiple",
  threshold: 2,
  fade: true,
  variant: "link",
  size: "sm",
});

const rootProps = reactiveOmit(props, "variant", "size");

const text =
  "Your order ships in two working days. You get an email with a tracking link when the parcel leaves the warehouse. You can change the address until then.";

const items = [
  { value: "shipping", title: "Shipping", content: text },
  { value: "returns", title: "Returns", content: `${text} ${text}` },
];
</script>

<template>
  <ShowMore v-bind="rootProps" class="flex w-full max-w-md flex-col gap-2">
    <ShowMoreItem
      v-for="item in items"
      v-slot="{ open }"
      :key="item.value"
      :value="item.value"
      class="rounded-2xl bg-muted/40 p-4"
    >
      <h4 class="mb-2 text-sm font-medium">{{ item.title }}</h4>
      <ShowMoreContent class="text-sm leading-6 text-muted-foreground">
        <p>{{ item.content }}</p>
      </ShowMoreContent>
      <ShowMoreButton :variant="props.variant" :size="props.size" class="px-0">
        {{ open ? "Show less" : "Show more" }}
        <ChevronDownIcon
          :class="[
            !props.disableAnimation && [
              'motion-safe:transition-transform motion-safe:ease-[cubic-bezier(0.16,1,0.3,1)]',
              open ? 'motion-safe:duration-240' : 'motion-safe:duration-160',
            ],
            open && 'rotate-180',
          ]"
        />
      </ShowMoreButton>
    </ShowMoreItem>
  </ShowMore>
</template>
