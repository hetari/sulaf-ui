<script setup lang="ts">
import { useIsMac } from "@sulaf/registry/shared/hooks/use-is-mac/useIsMac";

type Props = {
  /** Text before the shortcut. */
  label?: string;
  /** Key pressed with ⌘ or Ctrl. */
  shortcut?: string;
};

const props = withDefaults(defineProps<Props>(), { label: "Shortcut hint:", shortcut: "K" });
const isMac = useIsMac();
</script>

<template>
  <p class="text-sm">
    {{ props.label }}
    <KbdGroup>
      <Kbd>
        {{ isMac ? `⌘${props.shortcut}` : `Ctrl ${props.shortcut}` }}
      </Kbd>
    </KbdGroup>
  </p>
</template>
