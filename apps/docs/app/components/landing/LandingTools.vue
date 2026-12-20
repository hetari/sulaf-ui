<script setup lang="ts">
import DataGridDemo from "@sulaf/registry/reka/components/data-grid/examples/toolbar.vue";
import FileLibraryDemo from "@sulaf/registry/reka/components/file-library/examples/basic.vue";
import KanbanDemo from "@sulaf/registry/reka/components/kanban/examples/basic.vue";
import { useMediaQuery } from "@vueuse/core";

const TOOLS = [
  {
    value: "data-grid",
    title: "Data grid",
    text: "Edit cells, then sort, filter and search 100 rows. Copy, paste and undo work too.",
    demo: DataGridDemo,
  },
  {
    value: "kanban",
    title: "Kanban",
    text: "Drag cards between columns, or pick them up with the keyboard.",
    demo: KanbanDemo,
  },
  {
    value: "file-library",
    title: "File upload",
    text: "Drop files, watch the progress, and reuse the ones you saved.",
    demo: FileLibraryDemo,
  },
];

// The tabs stand in a column on a wide page, so the arrow keys follow.
const wide = useMediaQuery("(min-width: 1024px)");
</script>

<template>
  <section aria-labelledby="landing-tools" class="flex flex-col gap-8 md:gap-10">
    <LandingHeading id="landing-tools">The parts that take weeks to build</LandingHeading>

    <Tabs
      default-value="data-grid"
      :orientation="wide ? 'vertical' : 'horizontal'"
      class="min-w-0 gap-4 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-start"
    >
      <TabsList
        aria-labelledby="landing-tools"
        class="no-scrollbar flex h-auto w-full min-w-0 items-stretch justify-start gap-1 overflow-x-auto bg-transparent p-0 lg:flex-col"
      >
        <TabsTrigger
          v-for="tool in TOOLS"
          :key="tool.value"
          :value="tool.value"
          class="h-auto flex-none flex-col items-start justify-start gap-1 rounded-xl px-4 py-3 text-start whitespace-normal hover:bg-muted/60 data-[state=active]:bg-muted data-[state=active]:shadow-none dark:data-[state=active]:border-transparent dark:data-[state=active]:bg-muted pointer-coarse:min-h-11"
        >
          <span class="text-lg font-medium tracking-[-0.01em] whitespace-nowrap">{{
            tool.title
          }}</span>
          <span class="hidden font-normal text-pretty text-muted-foreground lg:block">{{
            tool.text
          }}</span>
        </TabsTrigger>
      </TabsList>

      <TabsContent
        v-for="tool in TOOLS"
        :key="tool.value"
        :value="tool.value"
        class="site-card min-w-0 p-3 data-[state=inactive]:hidden"
      >
        <p class="px-2 pt-1 pb-3 text-sm text-pretty text-muted-foreground lg:hidden">
          {{ tool.text }}
        </p>
        <div
          class="flex min-h-120 min-w-0 items-center justify-center rounded-2xl bg-muted/40 p-3 sm:p-6"
        >
          <component :is="tool.demo" />
        </div>
      </TabsContent>
    </Tabs>
  </section>
</template>
