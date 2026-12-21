<script setup lang="ts">
import { parseDate } from "@internationalized/date";
import { Button } from "@sulaf/ui/components/ui/button";
import type { DateValue } from "reka-ui";
import { computed } from "vue";

import DataGridCalendar from "./DataGridCalendar.vue";
import DataGridPopoverEditor from "./DataGridPopoverEditor.vue";
import type { DataGridEditorEmits, DataGridEditorProps } from "./types";
import { fromDay, getEmptyValue, getLabel, toDay } from "./values";

const props = defineProps<DataGridEditorProps>();
const emit = defineEmits<DataGridEditorEmits>();

const date = computed(() => {
  const day = toDay(props.value);
  return day ? parseDate(day) : undefined;
});

const pick = (next: DateValue) => emit("commit", fromDay(toDay(next.toString()), props.value));
</script>

<template>
  <DataGridPopoverEditor
    :label="getLabel(cell.column)"
    class="w-auto"
    @close="emit('cancel')"
    @cancel="emit('cancel')"
  >
    <DataGridCalendar :model-value="date" @update:model-value="pick" />
    <div v-if="date" class="border-t p-2">
      <Button
        variant="ghost"
        size="sm"
        class="w-full"
        @click="emit('commit', getEmptyValue(cell.column))"
      >
        Clear
      </Button>
    </div>
  </DataGridPopoverEditor>
</template>
