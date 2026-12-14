<script setup lang="ts">
import { ChevronDownIcon } from "@lucide/vue";
import type { ShowMoreButtonProps, ShowMoreProps } from "@sulaf/registry/reka/components/show-more";

type DemoProps = Pick<ShowMoreProps, "threshold" | "fade" | "disabled"> &
  Pick<ShowMoreButtonProps, "variant" | "size"> & {
    /** Seconds the height change takes. @preview min=0 max=2 step=0.05 */
    duration?: number;
    ease?: "linear" | "easeIn" | "easeOut" | "easeInOut" | "backOut";
  };

const props = withDefaults(defineProps<DemoProps>(), {
  threshold: 2,
  fade: true,
  disabled: false,
  variant: "link",
  size: "sm",
  duration: 0.35,
  ease: "easeInOut",
});

const text =
  "Your order ships in two working days. You get an email with a tracking link when the parcel leaves the warehouse. You can change the address until then.";

const items = [
  { value: "shipping", title: "Shipping", content: text },
  { value: "returns", title: "Returns", content: `${text} ${text}` },
];
</script>

<template>
  <ShowMore
    type="multiple"
    :threshold="props.threshold"
    :fade="props.fade"
    :disabled="props.disabled"
    :animation="{ duration: props.duration, ease: props.ease }"
    class="flex w-full max-w-md flex-col gap-6"
  >
    <ShowMoreItem v-for="item in items" v-slot="{ open }" :key="item.value" :value="item.value">
      <h4 class="mb-2 font-semibold">{{ item.title }}</h4>
      <ShowMoreContent class="text-sm leading-6 text-muted-foreground">
        <p>{{ item.content }}</p>
      </ShowMoreContent>
      <ShowMoreButton :variant="props.variant" :size="props.size" class="px-0">
        {{ open ? "Show less" : "Show more" }}
        <ChevronDownIcon :class="open && 'rotate-180'" />
      </ShowMoreButton>
    </ShowMoreItem>
  </ShowMore>
</template>
