<script setup lang="ts">
import { EyeIcon } from "@lucide/vue";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@sulaf/ui/components/ui/input-group";
import { useEventListener } from "@vueuse/core";
import { useId } from "reka-ui";
import { computed, useTemplateRef } from "vue";

import type { PasswordInputEmits, PasswordInputProps } from "./types";

// Attributes such as `name` and `required` belong on the input, not on the wrapper.
defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<PasswordInputProps>(), {
  toggleLabel: "Show password",
  autocomplete: "current-password",
});
defineEmits<PasswordInputEmits>();
defineSlots<{
  /** Extra addons of the input group, such as a leading icon. */
  default?: () => unknown;
  /** Replaces the icon of the toggle button. */
  icon?: (props: { visible: boolean }) => unknown;
}>();

const model = defineModel<string>("modelValue");
const value = computed({
  get: () => model.value ?? props.defaultValue ?? "",
  set: (next) => (model.value = next),
});

// `default: undefined` stops Vue from turning an absent `visible` into `false`.
const visibleModel = defineModel<boolean | undefined>("visible", { default: undefined });
const visible = computed({
  get: () => visibleModel.value ?? props.defaultVisible,
  set: (next) => (visibleModel.value = next),
});

const fallbackId = useId(undefined, "password-input");
const inputId = computed(() => props.id ?? fallbackId);

// Some password managers offer to save only a field that is `type="password"` when it is sent.
const input = useTemplateRef("input");
useEventListener(
  () => (input.value?.$el as HTMLInputElement | undefined)?.form,
  "submit",
  () => {
    if (visible.value) visible.value = false;
  },
);
</script>

<template>
  <InputGroup
    data-slot="password-input"
    :data-visible="visible ? '' : undefined"
    :data-disabled="disabled ? '' : undefined"
    :class="props.class"
  >
    <!-- A shown password must not be spell checked, capitalized or corrected. -->
    <InputGroupInput
      ref="input"
      autocapitalize="off"
      autocorrect="off"
      spellcheck="false"
      v-bind="$attrs"
      :id="inputId"
      v-model="value"
      :type="visible ? 'text' : 'password'"
      :autocomplete="autocomplete"
      :disabled="disabled"
      class="[&::-ms-reveal]:hidden"
    />
    <slot />
    <InputGroupAddon align="inline-end">
      <InputGroupButton
        type="button"
        size="icon-xs"
        data-slot="password-input-toggle"
        :aria-label="toggleLabel"
        :aria-pressed="visible"
        :aria-controls="inputId"
        :disabled="disabled"
        class="pointer-coarse:hitbox pointer-coarse:hitbox-size-[10px]"
        @click="visible = !visible"
      >
        <slot name="icon" :visible="visible">
          <span class="relative flex" aria-hidden="true">
            <EyeIcon class="size-4" />
            <span
              v-if="visible"
              data-slot="password-input-slash"
              class="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 rotate-45 bg-current"
            />
          </span>
        </slot>
      </InputGroupButton>
    </InputGroupAddon>
  </InputGroup>
</template>
