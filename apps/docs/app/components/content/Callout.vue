<script setup lang="ts">
import {
  AlertCircleIcon,
  AlertTriangleIcon,
  BugIcon,
  CheckCircleIcon,
  InfoIcon,
  LightbulbIcon,
  NotebookPen,
} from "@lucide/vue";
import { Alert, AlertDescription, AlertTitle } from "@sulaf/ui/components/ui/alert";
import { cn } from "cn";
import type { HTMLAttributes } from "vue";

type CalloutType = keyof typeof typeMap;

const props = withDefaults(
  defineProps<{
    type?: CalloutType;
    title?: string;
    class?: HTMLAttributes["class"];
    icon?: boolean;
  }>(),
  {
    type: "default",
    icon: true,
  },
);

/** A status says its name too, so it never relies on color alone. */
const typeMap = {
  default: { icon: InfoIcon, iconClass: "text-muted-foreground", word: "" },
  info: { icon: InfoIcon, iconClass: "text-muted-foreground", word: "" },
  warning: { icon: AlertTriangleIcon, iconClass: "text-warning", word: "Warning" },
  error: { icon: AlertCircleIcon, iconClass: "text-destructive", word: "Error" },
  success: { icon: CheckCircleIcon, iconClass: "text-success", word: "Success" },
  note: { icon: NotebookPen, iconClass: "text-muted-foreground", word: "" },
  tip: { icon: LightbulbIcon, iconClass: "text-muted-foreground", word: "" },
  danger: { icon: BugIcon, iconClass: "text-destructive", word: "Danger" },
} as const;

const selected = typeMap[props.type];
const IconComponent = selected.icon;
const title = props.title || selected.word;
</script>

<template>
  <Alert
    :class="
      cn(
        'my-6 flex w-auto items-start gap-3 rounded-xl border-0 bg-muted/60 p-4 text-foreground',
        props.class,
      )
    "
  >
    <component
      :is="IconComponent"
      v-if="props.icon && IconComponent"
      :class="cn('size-5 shrink-0 translate-y-0.5', selected.iconClass)"
    />
    <div class="flex-1">
      <AlertTitle v-if="title" class="mb-1 leading-tight font-medium tracking-[-0.01em]">
        {{ title }}
      </AlertTitle>
      <AlertDescription class="text-sm leading-[1.55] text-foreground select-text">
        <slot />
      </AlertDescription>
    </div>
  </Alert>
</template>
