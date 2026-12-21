<script setup lang="ts">
import { useDataGrid } from "@sulaf/registry/reka/components/data-grid";
import type { DataGridColumnDef } from "@sulaf/registry/reka/components/data-grid";
import type { FileUploadHandlerOptions } from "@sulaf/registry/reka/components/file-upload";
import { promiseTimeout } from "@vueuse/core";
import type { DateValue } from "reka-ui";

import { money, ringOf } from "./data";
import type { StoreArea } from "./data";

defineProps<{ active?: StoreArea }>();

type Product = { id: string; name: string; stock: number; price: number; live: boolean };

const products = ref<Product[]>([
  { id: "shirt", name: "Linen shirt", stock: 24, price: 59, live: true },
  { id: "tote", name: "Canvas tote", stock: 61, price: 34, live: true },
  { id: "socks", name: "Wool socks", stock: 3, price: 14, live: true },
  { id: "jacket", name: "Field jacket", stock: 9, price: 164, live: true },
]);

const columns: DataGridColumnDef<Product>[] = [
  { accessorKey: "name", header: "Product", size: 180 },
  { accessorKey: "stock", header: "Stock", size: 88, meta: { variant: "number", min: 0 } },
  {
    accessorKey: "price",
    header: "Price",
    size: 96,
    meta: { variant: "number", min: 0, format: money },
  },
  { accessorKey: "live", header: "Live", size: 72, meta: { variant: "boolean" } },
];

const grid = useDataGrid({
  data: products,
  columns,
  getRowId: (row) => row.id,
  createRow: () => ({ id: `new-${Date.now()}`, name: "", stock: 0, price: 0, live: false }),
  enableRowDeletion: true,
});

const files = ref<File[]>([]);
const sale = shallowRef<DateValue>();
/** The first day of the calendar. It is today, and the only `DateValue` this file needs. */
let firstDay: DateValue | undefined;
function remember(day?: DateValue) {
  firstDay ??= day;
  return "";
}

const PHOTO = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160" fill="none" stroke="#777" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M56 30L28 48l12 24 14-7v65h52V65l14 7 12-24-28-18c-4 16-44 16-48 0z"/></svg>`;

/** A stand-in for a server. It reports progress, and stops when `signal` aborts. */
async function upload(_file: File, { signal, onProgress }: FileUploadHandlerOptions) {
  for (let progress = 0; progress <= 100; progress += 5) {
    if (signal.aborted) return;
    onProgress(progress);
    // oxlint-disable-next-line no-await-in-loop -- one step after another
    await promiseTimeout(60);
  }
}

defineExpose({
  restock: () => grid.updateCells({ rowId: "socks", columnId: "stock", value: 40 }),
  addProduct: () => {
    if (products.value.some((item) => item.id === "cap")) return;
    grid.addRows([{ id: "cap", name: "Cord cap", stock: 30, price: 28, live: false }]);
  },
  attach: () => {
    files.value = [new File([PHOTO], "cord-cap.svg", { type: "image/svg+xml" })];
  },
  schedule: () => {
    if (firstDay) sale.value = firstDay.add({ days: 2 });
    grid.updateCells({ rowId: "cap", columnId: "live", value: true });
  },
});
</script>

<template>
  <div class="flex flex-col gap-3">
    <div
      data-area="products"
      :class="ringOf(active, 'products')"
      class="rounded-xl outline-2 transition-[outline-color] duration-200"
    >
      <DataGrid :grid="grid" :height="240" stretch-columns aria-label="Products">
        <template #add-row>Add a product</template>
      </DataGrid>
    </div>
    <div class="grid gap-3 md:grid-cols-2">
      <div
        data-area="upload"
        :class="ringOf(active, 'upload')"
        class="rounded-xl outline-2 transition-[outline-color] duration-200"
      >
        <FileUpload v-model="files" :upload="upload" accept="image/*" multiple :max-files="3">
          <FileUploadDropzone class="px-3 py-5">
            <p class="text-sm font-medium">
              Drop a product photo or
              <FileUploadTrigger variant="link" class="h-auto p-0 text-foreground underline">
                browse
              </FileUploadTrigger>
            </p>
            <p class="text-xs text-muted-foreground">It stays in this tab.</p>
          </FileUploadDropzone>
          <FileUploadPanel>
            <FileUploadList v-slot="{ items }">
              <FileUploadItem v-for="{ file, key } in items" :key="key" :file="file">
                <FileUploadItemPreview />
                <FileUploadItemMetadata>
                  <template #progress><FileUploadItemProgress /></template>
                </FileUploadItemMetadata>
                <FileUploadItemDelete />
              </FileUploadItem>
            </FileUploadList>
          </FileUploadPanel>
        </FileUpload>
      </div>
      <div
        data-area="date"
        :class="ringOf(active, 'date')"
        class="flex flex-col gap-2 rounded-xl outline-2 transition-[outline-color] duration-200"
      >
        <p id="sale-label" class="px-1 text-xs text-muted-foreground">Goes on sale</p>
        <ClientOnly>
          <DateField v-model="sale" locale="en-US" aria-labelledby="sale-label" />
          <MiniCalendar
            v-model="sale"
            :days="4"
            locale="en-US"
            class="w-full justify-between bg-background dark:bg-accent/40"
          >
            <template #default="{ dates }">
              <MiniCalendarPrev />
              <MiniCalendarDays />
              <MiniCalendarNext />
              <span hidden>{{ remember(dates[0]) }}</span>
            </template>
          </MiniCalendar>
          <template #fallback>
            <div class="h-9 rounded-md bg-muted/60" />
            <div class="h-18 rounded-xl bg-muted/60" />
          </template>
        </ClientOnly>
      </div>
    </div>
  </div>
</template>
