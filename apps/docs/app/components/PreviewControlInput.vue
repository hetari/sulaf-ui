<script setup lang="ts">
import { Tooltip, TooltipContent, TooltipTrigger } from "@sulaf/ui/components/ui/tooltip";

import type { ControlValue, PreviewControl } from "~/lib/preview-controls";
import { PREVIEW_SLOT_TEXT_KEY, coerceControlInput } from "~/lib/preview-controls";

const props = defineProps<{
  control: PreviewControl;
  inputId: string;
  name: string;
}>();

const emit = defineEmits<{
  change: [value: ControlValue];
}>();
const fieldLabel = computed(() => (props.name === PREVIEW_SLOT_TEXT_KEY ? "text" : props.name));
const typeName = computed(() => {
  if (props.control.options) return "enum";
  if (typeof props.control.value === "boolean") return "boolean";
  if (typeof props.control.value === "number") return "number";
  return "string";
});

const controlTooltip = computed(() => {
  if (props.control.options || typeof props.control.value === "boolean") return fieldLabel.value;
  return `${fieldLabel.value} (${typeName.value})`;
});

function emitCoerced(value: ControlValue) {
  const next = coerceControlInput(props.control, value);
  if (next !== undefined) emit("change", next);
}

/** Text the user is typing. Kept apart from the value so "0." and "" survive. */
const draft = ref(String(props.control.value));
watch(
  () => props.control.value,
  (value) => {
    if (Number(draft.value) !== value) draft.value = String(value);
  },
);

function onNumberInput(raw: string | number) {
  draft.value = String(raw);
  if (draft.value === "" || Number.isNaN(Number(draft.value))) return;
  emitCoerced(snapNumber(Number(draft.value)));
}

/** Clamp to min/max and snap to step, like the upstream number field. */
function snapNumber(input: number) {
  const { min, max, step } = props.control;
  let next = input;
  if (min !== undefined) next = Math.max(min, next);
  if (max !== undefined) next = Math.min(max, next);
  if (step) next = Number((Math.round(next / step) * step).toFixed(6));
  return next;
}

function onNumberBlur() {
  draft.value = String(props.control.value);
}

function onSlider(value: number[] | undefined) {
  const next = value?.[0];
  emit("change", typeof next === "number" ? next : props.control.value);
}

const selectModel = computed({
  get: () => String(props.control.value),
  set: (value: string) => emitCoerced(value),
});

const hasSlider = computed(
  () =>
    typeof props.control.value === "number" &&
    props.control.min !== undefined &&
    props.control.max !== undefined,
);

const isSwitch = computed(() => typeof props.control.value === "boolean");

// `Slider` does not pass attributes to its thumb, which is the control that needs the name.
const sliderRow = useTemplateRef("sliderRow");
watchPostEffect(() => {
  sliderRow.value?.querySelector("[role=slider]")?.setAttribute("aria-label", fieldLabel.value);
});
</script>

<template>
  <div
    data-slot="control"
    :class="
      isSwitch ? 'flex w-full min-w-0 items-center gap-2' : 'flex w-full min-w-0 flex-col gap-1.5'
    "
  >
    <div :class="isSwitch ? 'min-w-0 basis-3/4' : 'min-w-0 w-full'">
      <Tooltip>
        <TooltipTrigger as-child>
          <Label
            :for="inputId"
            class="block w-full cursor-default truncate leading-[1.2] font-medium text-foreground/80 select-auto"
          >
            {{ fieldLabel }}
          </Label>
        </TooltipTrigger>
        <TooltipContent side="top" align="start">
          {{ controlTooltip }}
        </TooltipContent>
      </Tooltip>
    </div>

    <div v-if="isSwitch" class="flex min-w-0 basis-1/4 items-center justify-end">
      <Switch
        :id="inputId"
        :model-value="control.value === true"
        :aria-label="fieldLabel"
        @update:model-value="(value) => emit('change', value === true)"
      />
    </div>

    <!-- A drag on the slider must not swipe the mobile drawer closed. -->
    <div
      v-else-if="hasSlider"
      ref="sliderRow"
      data-reka-swipe-ignore
      class="flex w-full min-w-0 items-center gap-2"
    >
      <Slider
        :model-value="[control.value as number]"
        :min="control.min"
        :max="control.max"
        :step="control.step ?? 1"
        class="min-w-0 flex-1"
        @update:model-value="onSlider"
      />
      <PreviewNumberInput
        :id="inputId"
        :model-value="draft"
        :min="control.min"
        :max="control.max"
        :step="control.step"
        :aria-label="fieldLabel"
        class="h-8 w-14 shrink-0 px-2"
        @update:model-value="onNumberInput"
        @blur="onNumberBlur"
      />
    </div>

    <Select v-else-if="control.options" v-model="selectModel" class="w-full min-w-0">
      <SelectTrigger :id="inputId" size="sm" class="h-8 w-full min-w-0">
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="start" class="max-h-60">
        <SelectItem v-for="(option, label) in control.options" :key="label" :value="String(option)">
          {{ label }}
        </SelectItem>
      </SelectContent>
    </Select>

    <PreviewNumberInput
      v-else-if="typeof control.value === 'number'"
      :id="inputId"
      :model-value="draft"
      @update:model-value="onNumberInput"
      @blur="onNumberBlur"
      class="h-8 w-full min-w-0"
    />

    <Input
      v-else
      :id="inputId"
      type="text"
      class="h-8 w-full min-w-0 px-2"
      :model-value="String(control.value)"
      @update:model-value="(value) => emitCoerced(String(value))"
    />
  </div>
</template>
