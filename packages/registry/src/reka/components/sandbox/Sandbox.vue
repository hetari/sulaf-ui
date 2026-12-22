<script setup lang="ts">
import { ScrollArea, ScrollBar } from "@sulaf/ui/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@sulaf/ui/components/ui/tabs";
import { cn } from "@sulaf/ui/lib/utils";
import { reactivePick } from "@vueuse/core";
import { useForwardProps } from "reka-ui";
import { computed } from "vue";

import { CodeEditor } from "../code-editor";
import SandboxPreview from "./SandboxPreview.vue";
import type { SandboxEmits, SandboxFiles, SandboxProps, SandboxTab } from "./types";

const props = withDefaults(defineProps<SandboxProps>(), {
  // Or Vue reads an absent boolean as `false`.
  unmountOnHide: undefined,
});
defineEmits<SandboxEmits>();

const files = defineModel<SandboxFiles>("files", { default: () => ({}) });
const tab = defineModel<SandboxTab>("tab", { default: "code" });
const file = defineModel<string | undefined>("file", { default: undefined });
const forwarded = useForwardProps(
  reactivePick(props, "activationMode", "as", "dir", "unmountOnHide"),
);
// A name that is not in `files` opens the first file.
const openFile = computed({
  get: () =>
    file.value && Object.hasOwn(files.value, file.value) ? file.value : Object.keys(files.value)[0],
  set: (name) => (file.value = name),
});

const languageOf = (name: string) => name.slice(name.lastIndexOf(".") + 1);
const edit = (name: string, code: string) => (files.value = { ...files.value, [name]: code });
</script>

<template>
  <Tabs
    v-bind="forwarded"
    v-model="tab"
    data-slot="sandbox"
    :class="cn('h-112 w-full min-w-0 gap-0 overflow-hidden rounded-xl border', props.class)"
  >
    <TabsList
      aria-label="View"
      class="h-10 w-full shrink-0 justify-start gap-4 rounded-none border-b bg-transparent px-3 py-0 pointer-coarse:h-12"
    >
      <TabsTrigger
        v-for="view in ['code', 'preview']"
        :key="view"
        :value="view"
        class="h-full flex-none rounded-none border-0 border-b-2 px-1 capitalize pointer-coarse:min-w-11 forced-colors:data-[state=active]:underline focus-visible:-outline-offset-1 focus-visible:ring-inset data-[state=active]:border-b-foreground data-[state=active]:bg-transparent data-[state=active]:shadow-none dark:data-[state=active]:border-b-foreground dark:data-[state=active]:bg-transparent"
      >
        {{ view }}
      </TabsTrigger>
    </TabsList>

    <TabsContent
      value="code"
      class="flex min-h-0 flex-col focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
    >
      <Tabs
        v-model="openFile"
        :activation-mode="props.activationMode"
        :dir="props.dir"
        class="min-h-0 flex-1 gap-0"
      >
        <!-- Many files scroll sideways instead of being cut off. -->
        <ScrollArea :dir="props.dir" class="w-full shrink-0 border-b">
          <TabsList
            aria-label="Files"
            class="h-9 w-max min-w-full justify-start rounded-none bg-transparent p-0 pointer-coarse:h-11"
          >
            <TabsTrigger
              v-for="name in Object.keys(files)"
              :key="name"
              :value="name"
              class="h-full flex-none rounded-none border-0 border-e border-e-border px-3 font-mono text-xs text-muted-foreground focus-visible:-outline-offset-1 focus-visible:ring-inset data-[state=active]:bg-muted data-[state=active]:text-foreground data-[state=active]:shadow-none dark:data-[state=active]:border-e-border dark:data-[state=active]:bg-muted forced-colors:data-[state=active]:underline"
            >
              {{ name }}
            </TabsTrigger>
          </TabsList>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
        <TabsContent
          v-for="(code, name) in files"
          :key="name"
          :value="name"
          class="min-h-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
        >
          <CodeEditor
            :model-value="code"
            :language="languageOf(String(name))"
            :label="String(name)"
            :copyable="false"
            class="h-full rounded-none border-0 has-[textarea:focus-visible]:ring-ring has-[textarea:focus-visible]:ring-inset forced-colors:has-[textarea:focus-visible]:-outline-offset-2"
            @update:model-value="edit(String(name), String($event))"
          />
        </TabsContent>
      </Tabs>
    </TabsContent>

    <!-- Mounted only while open, so each visit runs the code as it is now. -->
    <TabsContent
      value="preview"
      class="min-h-0 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid"
    >
      <SandboxPreview v-if="tab === 'preview'" :files="files" />
    </TabsContent>
  </Tabs>
</template>
