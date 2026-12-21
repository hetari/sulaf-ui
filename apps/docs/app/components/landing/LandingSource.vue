<script setup lang="ts">
import { FileIcon, FolderIcon, FolderOpenIcon } from "@lucide/vue";

type SourceFile = { name: string; content: string };
type SourceNode = { name: string; children?: SourceNode[] };

// A glob, not an import: the registry may not be built yet, and then this section is left out.
const built = import.meta.glob<{ files: { path: string; content: string }[] }>(
  "@sulaf/registry-dist/r/reka/rating.json",
  { import: "default" },
);

const { data: files } = await useAsyncData("landing-source", async () => {
  const load = Object.values(built)[0];
  if (!load) return [];
  const item = await load();
  return item.files.map(({ path, content }): SourceFile => ({
    name: path.split("/").at(-1) ?? path,
    // The CLI rewrites this build path to the alias of your project.
    content: content.replaceAll("@/registry/sulaf/", "@/"),
  }));
});

const tree = computed<SourceNode[]>(() => [
  {
    name: "components",
    children: [
      { name: "rating", children: (files.value ?? []).map(({ name }): SourceNode => ({ name })) },
    ],
  },
]);
const getKey = (node: SourceNode) => node.name;

const selected = shallowRef<SourceNode>({ name: "Rating.vue" });
const file = computed(
  () => files.value?.find(({ name }) => name === selected.value.name) ?? files.value?.[0],
);

/** The paragraph fills in word by word as it scrolls by. */
const WORDS =
  "The CLI writes the files into your project, next to your other shadcn-vue components. There is no Sulaf package to wait on when you need to change one.".split(
    " ",
  );

function select(node: SourceNode | undefined) {
  // A second press on the open file clears the selection, so keep the file open.
  if (node) selected.value = node;
}
</script>

<template>
  <section v-if="file" aria-labelledby="landing-source" class="flex flex-col gap-8 md:gap-10">
    <LandingHeading id="landing-source">The source is yours to change</LandingHeading>

    <p
      class="lede max-w-[34ch] text-2xl leading-[1.25] font-medium tracking-[-0.02em] text-pretty lg:ms-[16.75rem] md:text-4xl md:leading-[1.2] md:tracking-[-0.03em]"
      :style="{ '--count': WORDS.length }"
    >
      <template v-for="(word, index) in WORDS" :key="index"
        ><span class="word" :style="{ '--index': index }">{{ word }}</span
        >{{ " " }}</template
      >
    </p>

    <div class="site-card grid gap-3 p-3 lg:grid-cols-[15rem_minmax(0,1fr)]">
      <TreeView
        v-slot="{ flattenItems }"
        :items="tree"
        :get-key="getKey"
        :model-value="selected"
        :default-expanded="['components', 'rating']"
        aria-label="Files of the Rating component"
        @update:model-value="select"
      >
        <TreeViewItem
          v-for="item in flattenItems"
          :key="item._id"
          v-slot="{ isExpanded }"
          v-bind="item.bind"
          @select="(event: Event) => item.hasChildren && event.preventDefault()"
        >
          <component
            :is="!item.hasChildren ? FileIcon : isExpanded ? FolderOpenIcon : FolderIcon"
            aria-hidden="true"
          />
          <span class="truncate">{{ item.value.name }}</span>
        </TreeViewItem>
      </TreeView>

      <!-- The height of the longest file, so a short one does not pull the page up. -->
      <div class="min-h-100 min-w-0 self-start overflow-hidden rounded-2xl bg-code">
        <DocsCodeBlock
          :key="file.name"
          :code="file.content"
          :language="file.name.split('.').at(-1) ?? 'ts'"
          preview
          line-numbers
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Reads as plain text where scroll timelines are missing, or with reduced motion. */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .lede {
      view-timeline: --lede block;
    }

    .word {
      --start: calc(18% + var(--index) / var(--count) * 34%);
      /* Not the shorthand: the CSS minifier would move the timeline into it, which browsers reject. */
      animation-name: fill;
      animation-timing-function: linear;
      animation-fill-mode: backwards;
      animation-timeline: --lede;
      animation-range: cover var(--start) cover calc(var(--start) + 5%);
    }
  }
}

@keyframes fill {
  from {
    color: var(--muted-foreground);
  }
}
</style>
