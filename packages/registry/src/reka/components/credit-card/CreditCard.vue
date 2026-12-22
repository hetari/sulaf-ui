<script setup lang="ts">
import { cn } from "@sulaf/ui/lib/utils";
import { Primitive } from "reka-ui";
import { computed } from "vue";

import CreditCardMark from "./CreditCardMark.vue";
import { detectCardNetwork, groupCardNumber } from "./number";
import type { CreditCardEmits, CreditCardNetwork, CreditCardProps } from "./types";

const props = withDefaults(defineProps<CreditCardProps>(), {
  number: "",
  name: "",
  expiry: "",
  cvc: "",
  variant: "brand",
  masked: false,
  defaultFlipped: false,
  flippable: false,
  disableAnimation: false,
  as: "div",
});
defineEmits<CreditCardEmits>();
defineSlots<{
  /** Top of the front, for your bank or product name. */
  issuer?: () => unknown;
  /** Replaces the network mark, such as with the mark of another network. */
  network?: (props: { network?: CreditCardNetwork }) => unknown;
}>();

// `default: undefined` stops Vue from turning an absent `flipped` into `false`.
const model = defineModel<boolean | undefined>("flipped", { default: undefined });
const flipped = computed({
  get: () => model.value ?? props.defaultFlipped,
  set: (value) => (model.value = value),
});

const network = computed(() => props.network ?? detectCardNetwork(props.number));
const groups = computed(() => groupCardNumber(props.number, network.value, props.masked));

// Real cards have fixed colors, so this item uses brand colors in place of theme tokens.
const SURFACES: Record<CreditCardNetwork | "unknown", string> = {
  visa: "bg-[#1434cb] text-white after:bg-white/5",
  mastercard: "bg-[#1f1f23] text-white after:bg-white/5",
  amex: "bg-[#006fcf] text-white after:bg-white/5",
  discover: "bg-[#eeeef0] text-[#18181b] to-black/5 after:bg-[#ff6000]",
  unknown: "bg-[#47474f] text-white after:bg-white/5",
};

const face = computed(() =>
  cn(
    "absolute inset-0 isolate overflow-hidden rounded-[5cqw] bg-linear-to-br from-white/5 via-transparent to-black/25 shadow-lg ring-1 ring-foreground/10 forced-colors:outline-1 forced-colors:outline-solid backface-hidden",
    // The large circle in the corner sits under the text.
    "after:pointer-events-none after:absolute after:-inset-e-1/4 after:-top-1/2 after:-z-10 after:aspect-square after:w-3/4 after:rounded-full",
    props.variant === "theme"
      ? "bg-primary text-primary-foreground after:bg-primary-foreground/5"
      : SURFACES[network.value ?? "unknown"],
    // Typing can change the network, so the colors fade from one to the next.
    !props.disableAnimation &&
      "duration-300 after:transition-[background-color] after:duration-300 motion-safe:transition-[background-color,color] motion-reduce:transition-[background-color,color,opacity]",
  ),
);
</script>

<template>
  <Primitive
    :as="as"
    data-slot="credit-card"
    :data-state="flipped ? 'back' : 'front'"
    :data-network="network"
    :data-variant="variant"
    :class="
      cn(
        '@container relative aspect-[1.586] w-full max-w-80 select-none perspective-distant',
        // The press answers on the whole card, so both faces shrink together.
        'has-[>button:active]:scale-98 motion-safe:transition-[scale] motion-safe:duration-150',
        props.class,
      )
    "
  >
    <div
      dir="ltr"
      :data-flipped="flipped || undefined"
      :class="
        cn(
          'group/card absolute inset-0 transform-3d motion-safe:data-flipped:rotate-y-180',
          !disableAnimation &&
            'ease-[cubic-bezier(0.77,0,0.175,1)] motion-safe:transition-transform motion-safe:duration-400',
        )
      "
    >
      <!-- With reduced motion the card does not turn: the faces fade into each other. -->
      <div
        data-slot="credit-card-front"
        :inert="flipped"
        :aria-hidden="flipped || undefined"
        :class="
          cn(
            face,
            'flex flex-col justify-between p-[6cqw] motion-reduce:group-data-flipped/card:opacity-0',
          )
        "
      >
        <div class="flex min-h-[6cqw] items-center text-[5cqw] font-semibold">
          <slot name="issuer" />
        </div>

        <div aria-hidden="true" class="flex items-center gap-[3cqw]">
          <span
            data-slot="credit-card-chip"
            class="h-[9.375cqw] w-[12.5cqw] rounded-[1.8cqw] bg-linear-to-br from-[#f8e7ae] via-[#d4ad58] to-[#a97d30]"
          >
            <svg viewBox="0 0 48 36" fill="none" class="size-full stroke-[#6f5218]/60">
              <path
                d="M0 12H15M0 24H15M33 12H48M33 24H48M15 18H33M15 0V9Q15 12 18 12H30Q33 12 33 9V0M15 36V27Q15 24 18 24H30Q33 24 33 27V36M15 12V24M33 12V24"
                stroke-width="1.5"
              />
            </svg>
          </span>
          <svg
            viewBox="0 0 16 20"
            fill="none"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
            class="w-[4.5cqw] opacity-80"
          >
            <path d="M2 7q2 3 0 6M5.5 5q3.5 5 0 10M9 3q5 7 0 14M12.5 1q6.5 9 0 18" />
          </svg>
        </div>

        <div data-slot="credit-card-number" class="font-mono text-[6.6cqw] tabular-nums">
          <span class="sr-only">{{ groups.join(" ") }}</span>
          <span aria-hidden="true" class="flex justify-between gap-[2cqw]">
            <span v-for="(group, index) in groups" :key="index">{{ group }}</span>
          </span>
        </div>

        <div class="flex items-end gap-[4cqw]">
          <div class="min-w-0 flex-1">
            <div class="text-[2.8cqw] uppercase opacity-90">
              {{ labels?.name ?? "Card holder" }}
            </div>
            <div dir="auto" :title="name" class="truncate text-[4.2cqw] font-medium uppercase">
              {{ name || "••••••" }}
            </div>
          </div>
          <div>
            <div class="text-[2.8cqw] uppercase opacity-90">{{ labels?.expiry ?? "Expires" }}</div>
            <div class="text-[4.2cqw] font-medium tabular-nums">{{ expiry || "••/••" }}</div>
          </div>
          <div data-slot="credit-card-network" class="flex min-w-[16cqw] justify-end">
            <slot name="network" :network="network">
              <!-- The key replays the fade when typing changes the network. -->
              <CreditCardMark
                v-if="network"
                :key="network"
                :network="network"
                :class="
                  cn(
                    !disableAnimation &&
                      'duration-200 motion-safe:transition-[scale,opacity] motion-safe:starting:scale-90 motion-safe:starting:opacity-0',
                  )
                "
              />
            </slot>
          </div>
        </div>
      </div>

      <div
        data-slot="credit-card-back"
        :inert="!flipped"
        :aria-hidden="!flipped || undefined"
        :class="
          cn(
            face,
            'flex flex-col gap-[6cqw] pt-[7cqw] motion-safe:rotate-y-180 motion-reduce:opacity-0 motion-reduce:group-data-flipped/card:opacity-100',
          )
        "
      >
        <div data-slot="credit-card-stripe" class="h-[13cqw] shrink-0 bg-[#141416]" />
        <div class="px-[6cqw]">
          <div class="text-end text-[2.8cqw] uppercase opacity-90">{{ labels?.cvc ?? "CVC" }}</div>
          <!-- The signature panel and the security code, printed the same on every card. -->
          <div class="flex h-[11cqw] items-stretch overflow-hidden rounded-[1.5cqw] bg-white">
            <div
              class="flex-1 bg-[repeating-linear-gradient(-45deg,#e4e4e7_0_1cqw,#f4f4f5_1cqw_2cqw)]"
            />
            <div
              class="flex min-w-[18cqw] items-center justify-center font-mono text-[4.5cqw] text-[#18181b] italic tabular-nums"
            >
              {{ cvc || "•••" }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <button
      v-if="flippable"
      type="button"
      :aria-label="labels?.flip ?? 'Show the back of the card'"
      :aria-pressed="flipped"
      class="absolute inset-0 cursor-pointer rounded-[5cqw] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      @click="flipped = !flipped"
    />
  </Primitive>
</template>
