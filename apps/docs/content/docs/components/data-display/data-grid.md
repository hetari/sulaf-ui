---
title: Data Grid
description: An editable grid for thousands of rows, with keyboard control, copy and paste, undo and search.
new: true
component: true
links:
  TanStack Table:
    Vue adapter: https://tanstack.com/table/latest/docs/framework/vue/vue-table
  TanStack Virtual:
    Vue adapter: https://tanstack.com/virtual/latest/docs/framework/vue/vue-virtual
  Reka UI:
    Scroll Area: https://reka-ui.com/docs/components/scroll-area
    Popover: https://reka-ui.com/docs/components/popover
    Dropdown Menu: https://reka-ui.com/docs/components/dropdown-menu
    Checkbox: https://reka-ui.com/docs/components/checkbox
    Select: https://reka-ui.com/docs/components/select
    Dialog: https://reka-ui.com/docs/components/dialog
    Context Menu: https://reka-ui.com/docs/components/context-menu
    Switch: https://reka-ui.com/docs/components/switch
    Calendar: https://reka-ui.com/docs/components/calendar
  shadcn-vue:
    Button: https://www.shadcn-vue.com/docs/components/button
    Badge: https://www.shadcn-vue.com/docs/components/badge
    Input: https://www.shadcn-vue.com/docs/components/input
    Textarea: https://www.shadcn-vue.com/docs/components/textarea
    Command: https://www.shadcn-vue.com/docs/components/command
    Kbd: https://www.shadcn-vue.com/docs/components/kbd
    Skeleton: https://www.shadcn-vue.com/docs/components/skeleton
item: reka/data-grid
---

::component-preview
---

name: data-grid/basic
align: center
customize: true
replay: true
---

::

`DataGrid` is a table that people edit like a spreadsheet. Select cells with the pointer or the keys, type to change them, and paste from Excel or Google Sheets. It is built on [TanStack Table](https://tanstack.com/table/latest), like the shadcn-vue [Data Table](https://www.shadcn-vue.com/docs/components/data-table).

The preview has 10,000 rows. Only the rows and columns on screen are rendered. Press `Ctrl` + `F` in the grid to search it.

## Installation

::steps

:::step
Install the main component:
:::

:::install-tabs{item="reka/data-grid"}
:::

:::step
Install the optional parts that you need:
:::

`getDataGridSelectColumn`: checkboxes that select rows.

:::install-tabs{compact item="reka/data-grid-select-column"}
:::

`getDataGridActionsColumn`: a menu in each row.

:::install-tabs{compact item="reka/data-grid-actions-column"}
:::

`DataGridSortMenu`: sorts by one or more columns.

:::install-tabs{compact item="reka/data-grid-sort-menu"}
:::

`DataGridFilterMenu`: shows only the rows that match.

:::install-tabs{compact item="reka/data-grid-filter-menu"}
:::

`DataGridRowHeightMenu`: changes the row height.

:::install-tabs{compact item="reka/data-grid-row-height-menu"}
:::

`DataGridViewMenu`: shows and hides columns.

:::install-tabs{compact item="reka/data-grid-view-menu"}
:::

`DataGridKeyboardShortcuts`: a dialog that lists the keys.

:::install-tabs{compact item="reka/data-grid-keyboard-shortcuts"}
:::

`DataGridSkeleton`: a placeholder while rows load.

:::install-tabs{compact item="reka/data-grid-skeleton"}
:::

`DataGridRuleMenu`: the base for your own menu. The sort and filter menus install it for you.

:::install-tabs{compact item="reka/data-grid-rule-menu"}
:::

::

## Layout

Create the grid with `useDataGrid`, and pass it to `DataGrid`.

```vue
<script setup lang="ts">
import { ref } from "vue";

import { DataGrid, useDataGrid } from "@/components/data-grid";
import type { DataGridColumnDef } from "@/components/data-grid";

type Person = { id: string; name: string; age: number };

const data = ref<Person[]>([{ id: "1", name: "Ada", age: 36 }]);

const columns: DataGridColumnDef<Person>[] = [
  { accessorKey: "name", header: "Name" },
  { accessorKey: "age", header: "Age", meta: { variant: "number" } },
];

const grid = useDataGrid({ data, columns, getRowId: (person) => person.id });
</script>

<template>
  <DataGrid :grid="grid" aria-label="People" />
</template>
```

### Optional parts

Add the column helpers to `columns`, and pass the same `grid` to each menu. This continues the example above.

```vue
<script setup lang="ts">
import { DataGrid, useDataGrid } from "@/components/data-grid";
import type { DataGridColumnDef } from "@/components/data-grid";
import { getDataGridActionsColumn } from "@/components/data-grid-actions-column";
import { DataGridFilterMenu } from "@/components/data-grid-filter-menu";
import { DataGridKeyboardShortcuts } from "@/components/data-grid-keyboard-shortcuts";
import { DataGridRowHeightMenu } from "@/components/data-grid-row-height-menu";
import { getDataGridSelectColumn } from "@/components/data-grid-select-column";
import { DataGridSortMenu } from "@/components/data-grid-sort-menu";
import { DataGridViewMenu } from "@/components/data-grid-view-menu";

const columns: DataGridColumnDef<Person>[] = [
  getDataGridSelectColumn<Person>(),
  { accessorKey: "name", header: "Name" },
  getDataGridActionsColumn<Person>({
    actions: ({ rowId, grid }) => [{ label: "Delete", onSelect: () => grid.deleteRows([rowId]) }],
  }),
];

const grid = useDataGrid({ data, columns, getRowId: (person) => person.id });
</script>

<template>
  <DataGridFilterMenu :grid="grid" />
  <DataGridSortMenu :grid="grid" />
  <DataGridRowHeightMenu :grid="grid" />
  <DataGridViewMenu :grid="grid" />
  <DataGridKeyboardShortcuts :grid="grid" />
  <DataGrid :grid="grid" aria-label="People" />
</template>
```

## API Reference

### useDataGrid

Call it in `setup`. It owns the edits, the history and the [TanStack table](https://tanstack.com/table/latest/docs/framework/vue/vue-table).

| Option              | Type                                            | Default   | Description                                                                                    |
| :------------------ | :---------------------------------------------- | :-------- | :--------------------------------------------------------------------------------------------- |
| `data`              | `MaybeRefOrGetter<T[]>`                         | —         | The rows. Pass a ref, and the grid writes every change back to it.                             |
| `columns`           | `MaybeRefOrGetter<DataGridColumnDef<T>[]>`      | —         | The columns, with the options of TanStack Table.                                               |
| `getRowId`          | `(row: T, index: number) => string`             | the index | Returns the id of a row. Set it when rows can be added, deleted or sorted.                     |
| `onDataChange`      | `(data: T[], details) => void`                  | —         | Runs after every change. `details` has the `reason`, `changes`, `addedRows` and `removedRows`. |
| `readOnly`          | `MaybeRefOrGetter<boolean>`                     | `false`   | Blocks editing by the user. Your own calls, such as `updateCells`, still work.                 |
| `createRow`         | `(details) => T \| null \| Promise<T \| null>`  | —         | Returns a new row, or `null` for none. It also shows the button that adds one.                 |
| `enableRowDeletion` | `MaybeRefOrGetter<boolean>`                     | `false`   | Lets people delete rows.                                                                       |
| `enableSearch`      | `MaybeRefOrGetter<boolean>`                     | `false`   | Opens search with `Ctrl` + `F` while the grid has focus.                                       |
| `enablePaste`       | `MaybeRefOrGetter<boolean>`                     | `true`    | Lets people paste.                                                                             |
| `maxHistory`        | `number`                                        | `100`     | Number of steps that undo keeps. `0` turns undo off.                                           |
| `rowHeight`         | `"short" \| "medium" \| "tall" \| "extra-tall"` | `"short"` | Row height at the start.                                                                       |
| `initialState`      | `TableOptions["initialState"]`                  | —         | Start state, such as `sorting` and `columnPinning`.                                            |
| `tableOptions`      | `Partial<TableOptions>`                         | —         | Any other option of TanStack Table.                                                            |
| `uploadFiles`       | `(details) => Promise<DataGridFile[]>`          | —         | Uploads the files of a `file` cell. Without it, they stay in the browser.                      |
| `deleteFiles`       | `(details) => Promise<void> \| void`            | —         | Deletes the files of a `file` cell.                                                            |
| `messages`          | `MaybeRef<Partial<DataGridMessages>>`           | English   | Replaces the screen reader text.                                                               |

With a getter or a read-only ref, the grid cannot write to `data`. Save the new rows in `onDataChange`.

Some options get one `details` object:

| Option         | `details`                                                                                                                                         |
| :------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ |
| `onDataChange` | `reason` is `edit`, `clear`, `paste`, `update-cells`, `add-rows`, `delete-rows`, `undo` or `redo`. Also `changes`, `addedRows` and `removedRows`. |
| `createRow`    | `reason` is `add-row`, `paste` or `insert-below`. With `insert-below`, also `afterRowId`.                                                         |
| `uploadFiles`  | `rowId`, `columnId` and `files`.                                                                                                                  |
| `deleteFiles`  | `rowId`, `columnId` and `fileIds`.                                                                                                                |

The keys of `messages` are `copied`, `cut`, `pasted`, `clipboardBlocked`, `cleared`, `edited`, `rowsAdded`, `rowsDeleted`, `undone`, `redone` and `sorted`. Each one is a function that returns the text.

`useDataGrid` returns the `grid`. These are the parts you use most:

| Name                           | Type                                 | Description                                                                          |
| :----------------------------- | :----------------------------------- | :----------------------------------------------------------------------------------- |
| `table`                        | `DataGridTable<T>`                   | The TanStack table, for sorting, filters, pinning and row selection.                 |
| `updateCells`                  | `(updates, { history }) => void`     | Changes one cell or many from your code. The changed cells flash.                    |
| `addRows`                      | `(rows, { afterRowId }) => string[]` | Adds rows and returns their ids.                                                     |
| `createRow`                    | `(afterRowId?) => Promise<void>`     | Adds one row from the `createRow` option, and moves to it.                           |
| `deleteRows`                   | `(rowIds: string[]) => void`         | Deletes rows.                                                                        |
| `deleteSelectedRows`           | `() => void`                         | Deletes the selected rows, or the rows of the selected cells.                        |
| `copy` / `cut` / `paste`       | `() => Promise<void>`                | Uses the clipboard of the browser, for your own buttons. Some browsers can block it. |
| `clear`                        | `() => void`                         | Empties the selected cells.                                                          |
| `undo` / `redo`                | `() => void`                         | Steps through the history.                                                           |
| `canUndo` / `canRedo`          | `boolean`                            | Whether there is a step to take.                                                     |
| `clearHistory`                 | `() => void`                         | Forgets the history, for example after a save.                                       |
| `focusCell`                    | `(position) => void`                 | Moves to a cell and scrolls to it.                                                   |
| `startEditing` / `stopEditing` | `(position, text?)` / `(move?)`      | Opens or closes the editor of a cell.                                                |
| `rowHeight`                    | `DataGridRowHeight`                  | The row height. You can set it.                                                      |
| `search`                       | `DataGridSearchState`                | Set `search.open` to open search from a button.                                      |

### Column meta

`meta` on a column says what it holds. A column with `accessorFn` is read only, because it has no key to write to.

| Name                       | Type                       | Default      | Description                                                                           |
| :------------------------- | :------------------------- | :----------- | :------------------------------------------------------------------------------------ |
| `variant`                  | `DataGridVariant`          | `"text"`     | What the column holds. The next table lists the variants.                             |
| `label`                    | `string`                   | the header   | Name of the column in menus and for screen readers.                                   |
| `icon`                     | `Component`                | by variant   | Icon of the header.                                                                   |
| `readOnly`                 | `boolean`                  | `false`      | Blocks editing of the column.                                                         |
| `options`                  | `DataGridOption[]`         | —            | The choices of `select` and `multi-select`. Both need it.                             |
| `min` / `max`              | `number`                   | —            | Limits of `number`.                                                                   |
| `format`                   | `Intl.NumberFormatOptions` | —            | How `number` shows, such as a currency.                                               |
| `control`                  | `"checkbox" \| "switch"`   | `"checkbox"` | The control of `boolean`.                                                             |
| `accept`                   | `string`                   | —            | File types of `file`.                                                                 |
| `multiple`                 | `boolean`                  | `true`       | Lets a `file` cell hold more than one file.                                           |
| `maxFiles` / `maxFileSize` | `number`                   | —            | Limits of `file`. The size is in bytes.                                               |
| `editor`                   | `Component`                | by variant   | Your own editor. It gets `cell`, `value` and `text`, and emits `commit` and `cancel`. |
| `formatValue`              | `(value) => string`        | —            | Text that the cell shows.                                                             |
| `parseValue`               | `(text) => unknown`        | —            | Reads pasted text. Return `undefined` to refuse it.                                   |
| `emptyValue`               | `unknown`                  | by variant   | Value of a cleared cell.                                                              |

#### Variants

| Variant        | Value              | Editor                                 | Empty value |
| :------------- | :----------------- | :------------------------------------- | :---------- |
| `text`         | `string`           | Input in the cell                      | `""`        |
| `long-text`    | `string`           | Text area in a popover                 | `""`        |
| `number`       | `number`           | Input in the cell                      | `null`      |
| `url`          | `string`           | Input in the cell. The cell is a link. | `""`        |
| `boolean`      | `boolean`          | None. The control toggles in place.    | `false`     |
| `select`       | `string`           | List with search                       | `null`      |
| `multi-select` | `string[]`         | List with search                       | `[]`        |
| `date`         | `string` or `Date` | Calendar                               | `null`      |
| `file`         | `DataGridFile[]`   | Drop area with the list of files       | `[]`        |

A `date` text has the form `2027-01-31`. A column keeps its type: a `Date` stays a `Date`.

#### Your own editor

Set `editor` to a component. It covers the cell, so place it with `absolute inset-0`. Save only once, and also save when the editor closes.

```vue
<script setup lang="ts">
import { Input } from "@/components/ui/input";
import type {
  DataGridEditorEmits,
  DataGridEditorProps,
  DataGridMove,
} from "@/components/data-grid";
import { useFocus } from "@vueuse/core";
import { onBeforeUnmount, ref, useTemplateRef } from "vue";

const props = defineProps<DataGridEditorProps>();
const emit = defineEmits<DataGridEditorEmits>();

const draft = ref(String(props.value ?? ""));
useFocus(useTemplateRef("input"), { initialValue: true });

let done = false;
function save(move?: DataGridMove) {
  if (done) return;
  done = true;
  emit("commit", draft.value, move);
}
function cancel() {
  done = true;
  emit("cancel");
}
onBeforeUnmount(() => save());
</script>

<template>
  <Input
    ref="input"
    v-model="draft"
    type="time"
    class="absolute inset-0 z-20 h-full rounded-none"
    @keydown.enter.prevent="save('down')"
    @keydown.tab.prevent="save($event.shiftKey ? 'previous' : 'next')"
    @keydown.esc.prevent="cancel"
    @blur="save()"
  />
</template>
```

### DataGrid

The grid itself. `aria-label` and other attributes go to the element with the `grid` role. The label is `Data grid` if you set none.

| Prop               | Type               | Default | Description                                                                    |
| :----------------- | :----------------- | :------ | :----------------------------------------------------------------------------- |
| `grid`             | `DataGridInstance` | —       | What `useDataGrid` returns.                                                    |
| `height`           | `number`           | `600`   | Largest height in px. The grid is shorter when it has few rows.                |
| `stretchColumns`   | `boolean`          | `false` | Widens the columns to fill the grid.                                           |
| `disableAnimation` | `boolean`          | `false` | Turns all animation off. Reduced motion is followed even when this is `false`. |

The `empty` slot shows when there are no rows. The `add-row` slot is the text of the button that adds a row.

With a pointer, people can do this:

| Action                               | Result                                                  |
| :----------------------------------- | :------------------------------------------------------ |
| Double-click, or tap the active cell | Edits the cell.                                         |
| Drag across cells                    | Selects a range.                                        |
| `Shift` + click                      | Selects up to the cell.                                 |
| `Ctrl` + click                       | Adds a cell to the selection.                           |
| Right-click                          | Opens a menu to copy, cut, paste, clear or delete rows. |
| Click a column header                | Opens a menu to sort, pin, fit or hide the column.      |
| Drag the edge of a header            | Resizes the column. Double-click the edge to fit it.    |

Copy and paste work with spreadsheets:

- One copied cell fills the whole selection.
- Read-only cells, and text that does not fit the column, are skipped.
- A paste with too many rows asks to add them. This needs `createRow`.
- After a cut, the paste moves the values.

Changed cells flash after a paste, an undo, a redo or `updateCells`. Rows glide to their new places after a sort.

### DataGridCell

`DataGrid` renders the cells. Style them with these attributes.

| Data Attribute    | Value                                              |
| :---------------- | :------------------------------------------------- |
| `[data-focused]`  | Present on the active cell.                        |
| `[data-selected]` | Present when the cell is selected.                 |
| `[data-editing]`  | Present while you edit the cell.                   |
| `[data-cut]`      | Present after you cut the cell, until you paste.   |
| `[data-match]`    | `"match" \| "active"`, when search finds the cell. |
| `[data-pinned]`   | `"start" \| "end"`, when the column is pinned.     |

### getDataGridSelectColumn

A column of checkboxes. The one in the header selects all rows. It takes any column option, such as `size`. Read the selected rows with `grid.table.getSelectedRowIds()`.

### getDataGridActionsColumn

A column with a menu button in each row. It takes `actions` and any column option.

| Option    | Type                                         | Description                                                |
| :-------- | :------------------------------------------- | :--------------------------------------------------------- |
| `actions` | `({ row, rowId, grid }) => DataGridAction[]` | Returns the actions of a row. It runs when the menu opens. |

### DataGridSortMenu, DataGridFilterMenu, DataGridViewMenu

`DataGridSortMenu` sorts by more than one column, and the first sort counts most. `DataGridFilterMenu` shows only the rows that match every filter, and its rules follow the `variant` of each column. `DataGridViewMenu` shows and hides columns. Set `enableHiding: false` on a column to leave it out.

| Prop               | Type                                     | Default    | Description                                                                    |
| :----------------- | :--------------------------------------- | :--------- | :----------------------------------------------------------------------------- |
| `grid`             | `DataGridInstance`                       | —          | What `useDataGrid` returns.                                                    |
| `align`            | `"start" \| "center" \| "end"`           | `"end"`    | Alignment with the button.                                                     |
| `side`             | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Side of the button.                                                            |
| `sideOffset`       | `number`                                 | `4`        | Space to the button in px.                                                     |
| `disabled`         | `boolean`                                | `false`    | Blocks the menu.                                                               |
| `disableAnimation` | `boolean`                                | `false`    | Turns all animation off. Reduced motion is followed even when this is `false`. |

The default slot replaces the button.

The filter rules depend on the `variant`. A filter with no value yet keeps all rows.

| Variant                    | Rules                                                                                                 |
| :------------------------- | :---------------------------------------------------------------------------------------------------- |
| `text`, `long-text`, `url` | Contains, does not contain, is, is not, starts with, ends with, is empty, is not empty.               |
| `number`                   | Is, is not, is less than, is at most, is more than, is at least, is between, is empty, is not empty.  |
| `date`                     | Is, is not, is before, is on or before, is after, is on or after, is between, is empty, is not empty. |
| `select`, `multi-select`   | Is any of, is none of, is empty, is not empty.                                                        |
| `boolean`                  | Is checked, is not checked.                                                                           |
| `file`                     | Is empty, is not empty.                                                                               |

### DataGridRowHeightMenu

Sets the row height. Taller rows show more lines of text.

| Prop               | Type                                         | Default    | Description                                                                    |
| :----------------- | :------------------------------------------- | :--------- | :----------------------------------------------------------------------------- |
| `grid`             | `DataGridInstance`                           | —          | What `useDataGrid` returns.                                                    |
| `labels`           | `Partial<Record<DataGridRowHeight, string>>` | English    | Names of the heights.                                                          |
| `align`            | `"start" \| "center" \| "end"`               | `"end"`    | Alignment with the button.                                                     |
| `side`             | `"top" \| "right" \| "bottom" \| "left"`     | `"bottom"` | Side of the button.                                                            |
| `sideOffset`       | `number`                                     | `0`        | Space to the button in px.                                                     |
| `disabled`         | `boolean`                                    | `false`    | Blocks the menu.                                                               |
| `disableAnimation` | `boolean`                                    | `false`    | Turns all animation off. Reduced motion is followed even when this is `false`. |

### DataGridKeyboardShortcuts

A dialog that lists only the keys that work now. Use it once on a page, because it listens for `Ctrl` + `/`.

| Prop               | Type               | Default | Description                                                                    |
| :----------------- | :----------------- | :------ | :----------------------------------------------------------------------------- |
| `grid`             | `DataGridInstance` | —       | What `useDataGrid` returns.                                                    |
| `open`             | `boolean`          | `false` | Opens the dialog. Use `v-model:open`.                                          |
| `disableAnimation` | `boolean`          | `false` | Turns all animation off. Reduced motion is followed even when this is `false`. |

The default slot replaces the button.

### DataGridSkeleton

Shows while the rows load. Its rows are as tall as short rows of the grid, so the page does not jump. Screen readers say its label, and not the bars inside it.

```vue
<script setup lang="ts">
import {
  DataGridSkeleton,
  DataGridSkeletonGrid,
  DataGridSkeletonToolbar,
} from "@/components/data-grid-skeleton";
</script>

<template>
  <DataGridSkeleton>
    <DataGridSkeletonToolbar />
    <DataGridSkeletonGrid />
  </DataGridSkeleton>
</template>
```

| Prop    | Type     | Default          | Description              |
| :------ | :------- | :--------------- | :----------------------- |
| `label` | `string` | `"Loading rows"` | What screen readers say. |

### DataGridSkeletonToolbar

Bars for the buttons above the grid.

| Prop               | Type      | Default | Description                                                            |
| :----------------- | :-------- | :------ | :--------------------------------------------------------------------- |
| `actionCount`      | `number`  | `4`     | Number of buttons.                                                     |
| `disableAnimation` | `boolean` | `false` | Stops the pulse. Reduced motion is followed even when this is `false`. |

### DataGridSkeletonGrid

Bars for the cells.

| Prop               | Type      | Default | Description                                                            |
| :----------------- | :-------- | :------ | :--------------------------------------------------------------------- |
| `rowCount`         | `number`  | `8`     | Number of rows.                                                        |
| `columnCount`      | `number`  | `5`     | Number of columns.                                                     |
| `disableAnimation` | `boolean` | `false` | Stops the pulse. Reduced motion is followed even when this is `false`. |

### DataGridRuleMenu

The sort and filter menus are built on it, and install it for you. Use it for a menu of your own, such as one that freezes columns. A rule is an object with the `id` of its column.

```vue
<script setup lang="ts">
import { DataGridRuleMenu } from "@/components/data-grid-rule-menu";
</script>

<template>
  <DataGridRuleMenu
    v-model="rules"
    :columns="columns"
    :create-rule="(column) => ({ id: column.id })"
    label="Freeze"
    title="Frozen columns"
    empty-title="No frozen columns"
  >
    <template #rule="{ rule, column, update }" />
  </DataGridRuleMenu>
</template>
```

| Prop               | Type                                     | Default    | Description                                                                          |
| :----------------- | :--------------------------------------- | :--------- | :----------------------------------------------------------------------------------- |
| `modelValue`       | `TRule[]`                                | —          | The rules, in order. Use `v-model`.                                                  |
| `columns`          | `DataGridColumn[]`                       | —          | The columns that can have a rule.                                                    |
| `createRule`       | `(column, previous?) => TRule`           | —          | Returns a rule for a column. `previous` is there when the user picks another column. |
| `label`            | `string`                                 | —          | Text of the button.                                                                  |
| `title`            | `string`                                 | —          | Text above the rules.                                                                |
| `emptyTitle`       | `string`                                 | —          | Text when there are no rules.                                                        |
| `addLabel`         | `string`                                 | `"Add"`    | Text of the button that adds a rule.                                                 |
| `align`            | `"start" \| "center" \| "end"`           | `"end"`    | Alignment with the button.                                                           |
| `side`             | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Side of the button.                                                                  |
| `sideOffset`       | `number`                                 | `4`        | Space to the button in px.                                                           |
| `disabled`         | `boolean`                                | `false`    | Blocks the menu.                                                                     |
| `disableAnimation` | `boolean`                                | `false`    | Turns all animation off. Reduced motion is followed even when this is `false`.       |

The `rule` slot holds the controls of one rule, and gives `rule`, `column` and `update`. The `icon` slot is the icon of the button, and the default slot replaces the button.

### Exported types

| Name                             | Shape                                                       | Description                                                        |
| :------------------------------- | :---------------------------------------------------------- | :----------------------------------------------------------------- |
| `DataGridBaseProps`              | `DataGridStyleProps & { grid }`                             | Props of the grid and its menus.                                   |
| `DataGridCellChange`             | `{ rowId, columnId, previousValue, newValue }`              | One change in `onDataChange`.                                      |
| `DataGridCellPartProps`          | `{ cell }`                                                  | Props of a part that draws one cell.                               |
| `DataGridCellPosition`           | `{ rowId, columnId }`                                       | A place in the grid.                                               |
| `DataGridCellProps`              | `{ cell, rowIndex, columnIndex, class? }`                   | Props of `DataGridCell`.                                           |
| `DataGridCellUpdate`             | `{ rowId, columnId, value }`                                | One change for `updateCells`.                                      |
| `DataGridChangeDetails`          | `{ reason, changes, addedRows, removedRows }`               | The second argument of `onDataChange`.                             |
| `DataGridChangeReason`           | A union of strings                                          | Why the rows changed.                                              |
| `DataGridColumn`                 | A TanStack `Column`                                         | A column at run time.                                              |
| `DataGridColumnDef`              | A TanStack `ColumnDef`                                      | A column that you define.                                          |
| `DataGridColumnHeaderProps`      | `{ header, class? }`                                        | Props of `DataGridColumnHeader`.                                   |
| `DataGridColumnMeta`             | See [Column meta](#column-meta)                             | The `meta` of a column.                                            |
| `DataGridContext`                | `{ grid, animated, disableAnimation, ... }`                 | What `useDataGridContext` returns.                                 |
| `DataGridCreateRowDetails`       | `{ reason, afterRowId? }`                                   | The argument of `createRow`.                                       |
| `DataGridEditorEmits`            | `commit: [value, move?]`, `cancel: []`                      | Events of your own editor.                                         |
| `DataGridEditorProps`            | `{ cell, value, text? }`                                    | Props of your own editor. `text` is the key that started the edit. |
| `DataGridFeatures`               | `typeof dataGridFeatures`                                   | The TanStack features of the grid.                                 |
| `DataGridFile`                   | `{ id, name, size, type, url? }`                            | One file of a `file` cell.                                         |
| `DataGridFilterOperator`         | A union of strings                                          | A filter rule, such as `contains`.                                 |
| `DataGridFilterValue`            | `{ operator, value?, endValue? }`                           | The value of one column filter.                                    |
| `DataGridInstance`               | See [useDataGrid](#usedatagrid)                             | What `useDataGrid` returns.                                        |
| `DataGridMenuProps`              | `DataGridBaseProps & { align, side, sideOffset, disabled }` | Props that the menus share.                                        |
| `DataGridMessages`               | `typeof defaultMessages`                                    | The screen reader text.                                            |
| `DataGridMove`                   | `"up" \| "down" \| "next" \| "previous"`                    | Where to go after an edit.                                         |
| `DataGridOption`                 | `{ label, value, icon? }`                                   | One choice.                                                        |
| `DataGridProps`                  | See [DataGrid](#datagrid)                                   | Props of `DataGrid`.                                               |
| `DataGridRowHeight`              | `"short" \| "medium" \| "tall" \| "extra-tall"`             | The row height.                                                    |
| `DataGridSearchState`            | `{ open, query, matches, index, next, previous }`           | The search of the grid.                                            |
| `DataGridStyleProps`             | `{ class?, disableAnimation? }`                             | Props that all visual parts share.                                 |
| `DataGridTable`                  | A TanStack `Table`                                          | The type of `grid.table`.                                          |
| `DataGridTableCell`              | A TanStack `Cell`                                           | The `cell` of a cell part.                                         |
| `DataGridTableHeader`            | A TanStack `Header`                                         | The `header` of a column header.                                   |
| `DataGridVariant`                | A union of strings                                          | See [Variants](#variants).                                         |
| `UseDataGridOptions`             | See [useDataGrid](#usedatagrid)                             | Options of `useDataGrid`.                                          |
| `DataGridAction`                 | `{ label, onSelect, variant?, disabled?, separator? }`      | One action. `separator` draws a line above it.                     |
| `DataGridActionContext`          | `{ row, rowId, grid }`                                      | What `actions` gets.                                               |
| `GetDataGridActions`             | —                                                           | The type of `actions`.                                             |
| `DataGridSortMenuProps`          | —                                                           | Props of `DataGridSortMenu`.                                       |
| `DataGridFilterMenuProps`        | —                                                           | Props of `DataGridFilterMenu`.                                     |
| `DataGridRowHeightMenuProps`     | —                                                           | Props of `DataGridRowHeightMenu`.                                  |
| `DataGridViewMenuProps`          | —                                                           | Props of `DataGridViewMenu`.                                       |
| `DataGridKeyboardShortcutsProps` | —                                                           | Props of `DataGridKeyboardShortcuts`.                              |
| `DataGridSkeletonGridProps`      | —                                                           | Props of `DataGridSkeletonGrid`.                                   |
| `DataGridSkeletonProps`          | —                                                           | Props of `DataGridSkeleton`.                                       |
| `DataGridSkeletonToolbarProps`   | —                                                           | Props of `DataGridSkeletonToolbar`.                                |
| `DataGridRule`                   | `{ id: string }`                                            | The least that a rule holds.                                       |
| `DataGridRuleMenuProps`          | —                                                           | Props of `DataGridRuleMenu`.                                       |

### Helpers

`data-grid` also exports these, for your own cells, menus and filters.

| Name                                   | Description                                                         |
| :------------------------------------- | :------------------------------------------------------------------ |
| `useDataGridContext()`                 | Gives `grid` to a custom cell or editor inside `DataGrid`.          |
| `getMeta`, `getVariant`, `getLabel`    | Read the meta, the variant and the name of a column.                |
| `getOptions`, `hasData`                | Get the choices of a column, and check that it holds data.          |
| `CONTROL_COLUMN`                       | Column options for a column that only holds controls.               |
| `dataGridFeatures`, `dataGridFilterFn` | The TanStack features and the filter function of the grid.          |
| `getFilterOperators`                   | Returns the filter rules of a variant.                              |
| `matchesFilter`, `needsFilterValue`    | Test a value against a filter, and check that a rule needs a value. |
| `defaultMessages`                      | The default screen reader text.                                     |
| `popupMotion(disableAnimation)`        | The motion classes of the menus and dialogs, for your own popups.   |
| `DataGridCell`, `DataGridColumnHeader` | The cell and header parts that `DataGrid` renders.                  |
| `DataGridVariantIcon`                  | The icon of a variant.                                              |

### Package exports

```typescript
import { DataGrid, useDataGrid } from "@/components/data-grid";
import { getDataGridActionsColumn } from "@/components/data-grid-actions-column";
import { DataGridFilterMenu } from "@/components/data-grid-filter-menu";
import { DataGridKeyboardShortcuts } from "@/components/data-grid-keyboard-shortcuts";
import { DataGridRowHeightMenu } from "@/components/data-grid-row-height-menu";
import { DataGridRuleMenu } from "@/components/data-grid-rule-menu";
import { getDataGridSelectColumn } from "@/components/data-grid-select-column";
import {
  DataGridSkeleton,
  DataGridSkeletonGrid,
  DataGridSkeletonToolbar,
} from "@/components/data-grid-skeleton";
import { DataGridSortMenu } from "@/components/data-grid-sort-menu";
import { DataGridViewMenu } from "@/components/data-grid-view-menu";

export type {
  DataGridCellUpdate,
  DataGridColumnDef,
  DataGridInstance,
  DataGridProps,
} from "@/components/data-grid";
export type {
  DataGridAction,
  DataGridActionContext,
  GetDataGridActions,
} from "@/components/data-grid-actions-column";
export type { DataGridSortMenuProps } from "@/components/data-grid-sort-menu";
export type { DataGridFilterMenuProps } from "@/components/data-grid-filter-menu";
export type { DataGridRowHeightMenuProps } from "@/components/data-grid-row-height-menu";
export type { DataGridViewMenuProps } from "@/components/data-grid-view-menu";
export type { DataGridKeyboardShortcutsProps } from "@/components/data-grid-keyboard-shortcuts";
export type {
  DataGridSkeletonGridProps,
  DataGridSkeletonProps,
  DataGridSkeletonToolbarProps,
} from "@/components/data-grid-skeleton";
export type { DataGridRule, DataGridRuleMenuProps } from "@/components/data-grid-rule-menu";
```

## Accessibility

### Keyboard Interactions

Follows the [Grid WAI-ARIA design pattern](https://www.w3.org/WAI/ARIA/apg/patterns/grid/). On a Mac, use `Cmd` in place of `Ctrl`. `Tab` leaves the grid, so nobody gets stuck in it.

| Key                      | Description                                                           |
| :----------------------- | :-------------------------------------------------------------------- |
| Arrow keys               | Moves one cell. With `Shift`, extends the selection.                  |
| `Ctrl` + arrow keys      | Moves to the edge of the grid. With `Shift`, extends the selection.   |
| `Home` / `End`           | Moves to the first or last cell of the row. With `Ctrl`, of the grid. |
| `PageUp` / `PageDown`    | Moves one page.                                                       |
| `Enter` / `F2` / `Space` | Edits the cell, or toggles a `boolean` cell.                          |
| `Enter`                  | While you edit, saves and moves down. With `Shift`, up.               |
| `Ctrl` + `Enter`         | Saves a `long-text` cell, where `Enter` adds a line.                  |
| Any character            | Replaces the value of the cell.                                       |
| `Tab`                    | While you edit, saves and moves to the next cell. With `Shift`, back. |
| `Escape`                 | Cancels the edit, or clears the selection.                            |
| `Delete` / `Backspace`   | Clears the selected cells.                                            |
| `Shift` + `Space`        | Selects the row.                                                      |
| `Ctrl` + `A`             | Selects all cells.                                                    |
| `Ctrl` + `C` / `X` / `V` | Copies, cuts and pastes.                                              |
| `Ctrl` + `Z`             | Undoes. With `Shift`, redoes. `Ctrl` + `Y` also redoes.               |
| `Ctrl` + `F`             | Opens search, with `enableSearch`.                                    |
| `Enter` / `Escape`       | In search, goes to the next match, or closes the search.              |
| `Shift` + `Enter`        | Adds a row below, with `createRow`.                                   |
| `Ctrl` + `Backspace`     | Deletes the selected rows, with `enableRowDeletion`.                  |

#### Optional parts

| Part                       | Key                     | Description                                         |
| :------------------------- | :---------------------- | :-------------------------------------------------- |
| Column headers             | Arrow keys, `Enter`     | Moves between headers, and opens the menu.          |
| Select column              | `Enter` / `Space`       | Selects the row when its checkbox cell is active.   |
| Select column              | `Shift` + click         | Selects all rows from the last one to this one.     |
| Actions column             | `Enter` / `Space`       | Opens the menu when its cell is active.             |
| Actions column             | `ArrowUp` / `ArrowDown` | Moves between the actions.                          |
| Sort, filter and rule menu | `Space` / `Enter`       | On a handle, picks the row up or drops it.          |
| Sort, filter and rule menu | `ArrowUp` / `ArrowDown` | Moves the picked up row.                            |
| View menu                  | `ArrowUp` / `ArrowDown` | Moves between the columns.                          |
| View menu                  | `Enter`                 | Shows or hides the column.                          |
| Row height menu            | `Enter` / `Space`       | Opens the select, or picks a height.                |
| Row height menu            | `ArrowUp` / `ArrowDown` | Moves between the heights.                          |
| Keyboard shortcuts         | `Ctrl` + `/`            | Opens or closes the dialog.                         |
| All menus and the dialog   | `Escape`                | Closes it. While you move a rule, cancels the move. |

## Examples

### Toolbar

The select column, the filter, sort, row height and view menus, and the keyboard shortcuts in one grid. Rows glide to their new places when you sort.

::component-preview
---

name: data-grid/toolbar
align: center
customize: true
replay: true
---

::

### Add and delete rows

`createRow` and `enableRowDeletion` let people change the rows. Each row also has a menu, and every step can be undone.

::component-preview
---

name: data-grid/rows
align: center
customize: true
replay: true
---

::

### Row actions

`getDataGridActionsColumn` adds a menu to each row.

::component-preview
---

name: data-grid-actions-column/basic
align: center
customize: true
replay: true
---

::

### Your own menu

`DataGridRuleMenu` makes a menu that freezes columns.

::component-preview
---

name: data-grid-rule-menu/basic
align: center
customize: true
replay: true
---

::

### Loading

`DataGridSkeleton` holds the place of the grid.

::component-preview
---

name: data-grid-skeleton/basic
align: center
customize: true
replay: true
---

::

### Custom cells

Pass `cell` to draw a cell yourself. The editor still follows `variant`. A column with `accessorFn` is read only.

::component-preview
---

name: data-grid/custom-cells
align: center
customize: true
replay: true
---

::

### Live updates

Use `updateCells` for data that comes from a server. With `history: false`, undo skips the change.

::component-preview
---

name: data-grid/live-updates
align: center
customize: true
replay: true
---

::

### No animation

With `disableAnimation`, rows move to their new places at once.

::component-preview
---

name: data-grid/no-animation
align: center
customize: true
replay: true
---

::
