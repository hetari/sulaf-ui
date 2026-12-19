<script setup lang="ts">
import { Check, Copy } from "@lucide/vue";
import { Swap, SwapOff, SwapOn } from "@sulaf/registry/reka/components/swap";
import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import { Button } from "@sulaf/ui/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@sulaf/ui/components/ui/tooltip";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

const props = withDefaults(
  defineProps<{
    value?: string;
    class?: HTMLAttributes["class"];
    variant?: ButtonVariants["variant"];
    tooltip?: string;
  }>(),
  {
    value: "",
    variant: "ghost",
    tooltip: "Copy to Clipboard",
  },
);
const { value } = toRefs(props);

const { copy, copied } = useClipboard({ source: value });
const announcer = useAnnouncer();

function handleCopy() {
  copy();
  announcer.polite("Copied to clipboard");
}
</script>

<template>
  <TooltipProvider>
    <Tooltip>
      <TooltipTrigger as-child>
        <Swap
          :swapped="copied"
          animation="scale"
          as-child
          class="absolute top-3 inset-e-2 z-10"
          @click="handleCopy"
        >
          <Button
            data-slot="copy-button"
            size="icon"
            :variant="variant"
            :class="cn('size-7 bg-code hover:opacity-100 focus-visible:opacity-100', props.class)"
            v-bind="$attrs"
          >
            <span class="sr-only">Copy</span>
            <SwapOn as="span"><Check /></SwapOn>
            <SwapOff as="span"><Copy /></SwapOff>
          </Button>
        </Swap>
      </TooltipTrigger>
      <TooltipContent>
        {{ copied ? "Copied" : tooltip }}
      </TooltipContent>
    </Tooltip>
  </TooltipProvider>
</template>
