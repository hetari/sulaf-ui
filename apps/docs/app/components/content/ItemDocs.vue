<script setup lang="ts">
import itemDocs from "@sulaf/registry-dist/docs/item-docs.json";

interface ItemDocsData {
  anatomy?: string;
  dataAttributes?: { part: string; name: string; values: string }[];
  a11y?: { pattern: string; keys: { key: string; description: string }[] };
}

const props = defineProps<{
  /** Registry item id, such as `reka/autocomplete`. The tables come from `meta.docs` in its item.ts. */
  name: string;
}>();

const docs = computed(() => (itemDocs as Record<string, ItemDocsData>)[props.name]);
// `reka/foo` -> `foo`, so heading ids stay valid anchors.
const slug = computed(() => props.name.split("/").pop()!);
</script>

<template>
  <template v-if="docs?.anatomy">
    <ProseH3 :id="`${slug}-layout`">Layout</ProseH3>
    <DocsCodeBlock :code="docs.anatomy" language="vue" />
  </template>

  <template v-if="docs?.dataAttributes?.length">
    <ProseH3 :id="`${slug}-data-attributes`">Data attributes</ProseH3>
    <ProseTable>
      <thead>
        <ProseTr>
          <ProseTh>Part</ProseTh>
          <ProseTh>Attribute</ProseTh>
          <ProseTh>Values</ProseTh>
        </ProseTr>
      </thead>
      <tbody>
        <ProseTr v-for="row in docs.dataAttributes" :key="`${row.part}${row.name}${row.values}`">
          <ProseTd>{{ row.part }}</ProseTd>
          <ProseTd
            ><code class="font-mono text-sm">{{ row.name }}</code></ProseTd
          >
          <ProseTd>{{ row.values }}</ProseTd>
        </ProseTr>
      </tbody>
    </ProseTable>
  </template>

  <template v-if="docs?.a11y">
    <ProseH3 :id="`${slug}-keyboard`">Keyboard interactions</ProseH3>
    <p class="mt-4 leading-7">
      Follows the
      <ProseA :href="docs.a11y.pattern">WAI-ARIA pattern</ProseA>.
    </p>
    <ProseTable>
      <thead>
        <ProseTr>
          <ProseTh>Key</ProseTh>
          <ProseTh>Description</ProseTh>
        </ProseTr>
      </thead>
      <tbody>
        <ProseTr v-for="row in docs.a11y.keys" :key="row.key">
          <ProseTd
            ><code class="font-mono text-sm">{{ row.key }}</code></ProseTd
          >
          <ProseTd>{{ row.description }}</ProseTd>
        </ProseTr>
      </tbody>
    </ProseTable>
  </template>
</template>
