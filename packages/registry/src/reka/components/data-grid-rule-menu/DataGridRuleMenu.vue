<script setup lang="ts" generic="TRule extends DataGridRule">
import { GripVertical, Plus, Trash2Icon } from "@lucide/vue";
import { Badge } from "@sulaf/ui/components/ui/badge";
import { Button } from "@sulaf/ui/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@sulaf/ui/components/ui/popover";
import { ScrollArea } from "@sulaf/ui/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@sulaf/ui/components/ui/select";
import { cn } from "@sulaf/ui/lib/utils";
import { computed, useId } from "vue";

import { getLabel, popupMotion } from "../data-grid";
import type { DataGridColumn } from "../data-grid";
import { Sortable, SortableContent, SortableItem, SortableItemHandle } from "../sortable";
import type { DataGridRule, DataGridRuleMenuProps } from "./types";

defineOptions({ inheritAttrs: false });

const props = withDefaults(defineProps<DataGridRuleMenuProps<TRule>>(), {
  align: "end",
  sideOffset: 4,
  addLabel: "Add",
  maxRules: Infinity,
});
/** The rules, in order. Use `v-model`. */
const rules = defineModel<TRule[]>({ required: true });
defineSlots<{
  /** Replaces the button. */
  default?: () => unknown;
  /** Icon of the button. */
  icon?: () => unknown;
  /** The controls of one rule, after its column. */
  rule?: (props: {
    rule: TRule;
    column: DataGridColumn;
    update: (change: Partial<TRule>) => void;
  }) => unknown;
}>();

const titleId = useId();

const findColumn = (id: string) => props.columns.find((column) => column.id === id);
const nameOf = (rule: TRule) => {
  const column = findColumn(rule.id);
  return column ? getLabel(column) : rule.id;
};

const unused = computed(() =>
  props.columns.filter((column) => !rules.value.some((rule) => rule.id === column.id)),
);
const rows = computed(() =>
  rules.value.flatMap((rule) => {
    const column = findColumn(rule.id);
    return column ? [{ rule, column, options: [column, ...unused.value] }] : [];
  }),
);

function add() {
  const [column] = unused.value;
  if (column) rules.value = [...rules.value, props.createRule(column)];
}

const replace = (rule: TRule, next: TRule) =>
  (rules.value = rules.value.map((item) => (item.id === rule.id ? next : item)));

function changeColumn(rule: TRule, id: string) {
  const column = findColumn(id);
  if (column) replace(rule, props.createRule(column, rule));
}

const remove = (rule: TRule) => (rules.value = rules.value.filter((item) => item.id !== rule.id));
</script>

<template>
  <Popover>
    <PopoverTrigger as-child>
      <slot>
        <Button variant="outline" size="sm" :disabled="disabled">
          <slot name="icon" />
          {{ label }}
          <Badge v-if="rules.length" variant="secondary" class="h-5 px-1.5 tabular-nums">
            {{ rules.length }}
          </Badge>
        </Button>
      </slot>
    </PopoverTrigger>
    <PopoverContent
      data-slot="data-grid-rule-menu"
      v-bind="$attrs"
      :aria-labelledby="titleId"
      :align="align"
      :side="side"
      :side-offset="sideOffset"
      :class="cn('flex w-96 flex-col gap-3 p-4', popupMotion(disableAnimation), props.class)"
    >
      <p :id="titleId" class="text-sm font-medium">{{ rules.length ? title : emptyTitle }}</p>

      <Sortable
        v-if="rules.length"
        v-model="rules"
        :get-item-value="(rule) => rule.id"
        :get-item-label="nameOf"
        :disable-animation="disableAnimation"
      >
        <ScrollArea
          class="flex max-h-80 flex-col *:data-[slot=scroll-area-viewport]:min-h-0 *:data-[slot=scroll-area-viewport]:flex-1"
        >
          <SortableContent class="flex flex-col gap-1">
            <SortableItem
              v-for="{ rule, column, options } in rows"
              :key="rule.id"
              :value="rule.id"
              class="bg-popover flex flex-wrap items-center gap-2 rounded-xl p-1 sm:flex-nowrap"
            >
              <Select
                :model-value="rule.id"
                @update:model-value="changeColumn(rule, String($event))"
              >
                <SelectTrigger size="sm" aria-label="Column" class="w-32 grow">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  :class="
                    cn(
                      'origin-(--reka-select-content-transform-origin)',
                      popupMotion(disableAnimation),
                    )
                  "
                >
                  <SelectItem v-for="option in options" :key="option.id" :value="option.id">
                    {{ getLabel(option) }}
                  </SelectItem>
                </SelectContent>
              </Select>
              <slot
                name="rule"
                :rule="rule"
                :column="column"
                :update="(change: Partial<TRule>) => replace(rule, { ...rule, ...change })"
              />
              <Button
                variant="ghost"
                size="icon-sm"
                :aria-label="`Remove ${nameOf(rule)}`"
                @click="remove(rule)"
              >
                <Trash2Icon />
              </Button>
              <SortableItemHandle
                class="text-muted-foreground"
                :aria-label="`Move ${nameOf(rule)}`"
              >
                <GripVertical class="size-4" />
              </SortableItemHandle>
            </SortableItem>
          </SortableContent>
        </ScrollArea>
      </Sortable>

      <div class="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          :disabled="!unused.length || rules.length >= maxRules"
          @click="add"
          ><Plus /> {{ addLabel }}</Button
        >
        <Button v-if="rules.length" variant="ghost" size="sm" @click="rules = []">Clear all</Button>
      </div>
    </PopoverContent>
  </Popover>
</template>
