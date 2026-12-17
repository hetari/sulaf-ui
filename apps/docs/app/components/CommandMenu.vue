<script setup lang="ts">
import { ChevronRight, Copy, CornerDownLeft, Square } from "@lucide/vue";
import {
  CommandStack,
  CommandStackEmpty,
  CommandStackGroup,
  CommandStackInput,
  CommandStackItem,
  CommandStackList,
  CommandStackLoading,
  CommandStackPage,
} from "@sulaf/registry/reka/components/command-stack";

import { NAVIGATION } from "~/lib/navigation";

type Props = {
  blocks?: { name: string; description: string; categories: string[] }[];
};

const props = withDefaults(defineProps<Props>(), {
  blocks: undefined,
});

const links = Object.values(NAVIGATION.main);
const groups = await useNavGroups();

const router = useRouter();
const isMac = useIsMac();
const config = useConfig();
const open = ref(false);
const paletteMounted = ref(false);
const listReady = ref(false);
const selectedType = ref<"page" | "component" | "block" | "copy" | null>(null);
const copyPayload = ref("");

let listReadyFrame = 0;

function scheduleListReady() {
  if (listReady.value) {
    return;
  }
  cancelAnimationFrame(listReadyFrame);
  listReadyFrame = requestAnimationFrame(() => {
    listReadyFrame = requestAnimationFrame(() => {
      listReady.value = true;
    });
  });
}

function warmPalette() {
  if (paletteMounted.value) {
    scheduleListReady();
    return;
  }
  if (typeof requestIdleCallback === "function") {
    requestIdleCallback(
      () => {
        paletteMounted.value = true;
        scheduleListReady();
      },
      { timeout: 2_000 },
    );
  } else {
    paletteMounted.value = true;
    scheduleListReady();
  }
}

watch(open, (isOpen) => {
  if (!isOpen) {
    return;
  }
  paletteMounted.value = true;
  scheduleListReady();
});

const { searchQuery, searchResults, isSearching } = useSearch();

const pmToDlxCommand: Record<string, string> = {
  npm: "npx",
  yarn: "yarn dlx",
  pnpm: "pnpm dlx",
  bun: "bunx",
};

const packageManager = config.config.value.packageManager || "pnpm";

const itemClass =
  "h-9 border border-transparent px-3 font-medium data-[highlighted]:border-input data-[highlighted]:bg-input/50";

// Sets the footer hint from the highlighted item. Only "click to copy" and blocks show a command.
function onHighlight(event?: { value?: unknown }) {
  const value = String(event?.value ?? "");
  if (value === "click to copy") {
    selectedType.value = "copy";
    copyPayload.value = "click to copy";
    return;
  }
  const block = props.blocks?.find((item) => item.name === value);
  if (block) {
    selectedType.value = "block";
    copyPayload.value = `${pmToDlxCommand[packageManager]} shadcn-vue@latest add ${block.name}`;
    return;
  }
  selectedType.value = "page";
  copyPayload.value = "";
}

function runCommand(command: () => unknown) {
  open.value = false;
  command();
}

function openItem(item: { path: string; external?: boolean }) {
  return item.external
    ? navigateTo(item.path, { external: true, open: { target: "_blank" } })
    : router.push(item.path);
}

const { copy } = useClipboard({ source: copyPayload });

onMounted(() => {
  const down = (e: KeyboardEvent) => {
    if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
      if (
        (e.target instanceof HTMLElement && e.target.isContentEditable) ||
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }
      e.preventDefault();
      open.value = !open.value;
    }
    if (e.key === "c" && (e.metaKey || e.ctrlKey) && open.value && copyPayload.value) {
      runCommand(copy);
    }
  };
  document.addEventListener("keydown", down);
  onUnmounted(() => {
    document.removeEventListener("keydown", down);
    cancelAnimationFrame(listReadyFrame);
  });
});
</script>

<template>
  <Dialog v-model:open="open">
    <DialogTrigger as-child>
      <Button
        variant="secondary"
        class="relative h-8 w-full justify-start bg-surface pl-3 font-medium text-foreground shadow-none sm:pr-12 md:w-48 lg:w-56 xl:w-64"
        @pointerenter="warmPalette"
      >
        <span class="hidden lg:inline-flex">Search documentation...</span>
        <span class="inline-flex lg:hidden">Search...</span>
        <KbdGroup class="absolute top-1.5 right-1.5 hidden gap-1 sm:flex">
          <Kbd>{{ isMac ? "⌘" : "Ctrl" }}</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </Button>
    </DialogTrigger>
    <DialogContent
      v-if="paletteMounted"
      class="rounded-xl border-none bg-clip-padding p-2 pb-11 shadow-2xl ring-4 ring-border/80"
      :show-close-button="false"
    >
      <DialogHeader class="sr-only">
        <DialogTitle>Search documentation...</DialogTitle>
        <DialogDescription>Search for a command to run...</DialogDescription>
      </DialogHeader>
      <CommandStack
        v-model:search="searchQuery"
        class="rounded-none bg-transparent"
        @highlight="onHighlight"
      >
        <CommandStackInput placeholder="Search documentation..." />
        <CommandStackList v-if="listReady" class="min-h-80 max-h-96">
          <CommandStackLoading v-if="isSearching" class="py-12" />
          <CommandStackEmpty class="py-12 text-center text-sm text-muted-foreground" />
          <CommandStackPage value="root">
            <CommandStackGroup v-if="searchResults.length > 0" heading="Search Results">
              <CommandStackItem
                v-for="result in searchResults"
                :key="result.path"
                :value="`${result.title} ${result.description || ''} ${result.path} ${result.excerpt || ''}`"
                :class="itemClass"
                @select="() => runCommand(() => router.push(result.path))"
              >
                <ChevronRight />
                <div class="flex flex-col">
                  <span class="font-medium">{{ result.title }}</span>
                  <span v-if="result.description" class="text-xs text-muted-foreground">{{
                    result.description
                  }}</span>
                  <span
                    v-if="result.excerpt"
                    class="mt-1 line-clamp-1 text-xs text-muted-foreground"
                    >{{ result.excerpt }}</span
                  >
                </div>
              </CommandStackItem>
            </CommandStackGroup>

            <CommandStackGroup v-if="!searchQuery || searchQuery.length < 2" heading="Pages">
              <CommandStackItem
                v-for="item in links"
                :key="item.href"
                :value="`Navigation ${item.name}`"
                :class="itemClass"
                @select="() => runCommand(() => router.push(item.href))"
              >
                <ChevronRight />
                {{ item.name }}
              </CommandStackItem>
            </CommandStackGroup>

            <CommandStackGroup v-for="group in groups" :key="group.title" :heading="group.title">
              <CommandStackItem
                v-for="item in group.items"
                :key="item.title"
                :value="item.title?.toString() ? `${group.title} ${item.title}` : ''"
                :keywords="item.type === 'component' ? ['component'] : undefined"
                :class="itemClass"
                @select="() => runCommand(() => openItem(item))"
              >
                <div
                  v-if="item.type === 'component'"
                  class="aspect-square size-4 rounded-full border border-dashed border-muted-foreground"
                />
                <ChevronRight v-else />
                {{ item.title }}
              </CommandStackItem>
            </CommandStackGroup>

            <CommandStackGroup v-if="!searchQuery || searchQuery.length < 2" heading="Actions">
              <CommandStackItem
                value="click to copy"
                :keywords="['copy', 'clipboard', 'click']"
                :class="itemClass"
                @select="() => runCommand(() => copy('click to copy'))"
              >
                <Copy class="size-4" />
                click to copy
              </CommandStackItem>
            </CommandStackGroup>

            <CommandStackGroup
              v-if="blocks?.length && (!searchQuery || searchQuery.length < 2)"
              heading="Blocks"
            >
              <CommandStackItem
                v-for="block in blocks"
                :key="block.name"
                :value="block.name"
                :keywords="['block', block.description, ...block.categories]"
                :class="itemClass"
                @select="
                  () =>
                    runCommand(() => router.push(`/blocks/${block.categories[0]}#${block.name}`))
                "
              >
                <Square />
                {{ block.description }}
                <span
                  class="ms-auto font-mono text-xs font-normal text-muted-foreground tabular-nums"
                >
                  {{ block.name }}
                </span>
              </CommandStackItem>
            </CommandStackGroup>
          </CommandStackPage>
        </CommandStackList>
        <div
          v-else
          class="flex min-h-80 items-center justify-center text-sm text-muted-foreground"
          aria-hidden="true"
        >
          Loading…
        </div>
      </CommandStack>
      <div
        class="absolute inset-x-0 bottom-0 z-20 flex h-10 items-center gap-2 rounded-b-xl border-t border-border/80 bg-muted/50 px-4 text-xs font-medium text-muted-foreground"
      >
        <div class="flex items-center gap-2">
          <CommandMenuKbd>
            <CornerDownLeft />
          </CommandMenuKbd>
          <span>{{ selectedType === "copy" ? "Click to Copy" : "Go to Page" }}</span>
        </div>
        <Separator v-if="copyPayload" orientation="vertical" class="h-4!" />
        <div v-if="copyPayload" class="flex items-center gap-1">
          <CommandMenuKbd>{{ isMac ? "⌘" : "Ctrl" }}</CommandMenuKbd>
          <CommandMenuKbd>C</CommandMenuKbd>
          {{ copyPayload }}
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>
