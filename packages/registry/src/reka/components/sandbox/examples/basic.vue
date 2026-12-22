<script setup lang="ts">
/* oxlint-disable no-useless-escape -- a plain closing script tag would end this block */
import type { SandboxProps } from "@sulaf/registry/reka/components/sandbox";
import { ref } from "vue";

// The panel cannot read the props that come from Reka UI, so they are named again here.
type RekaProps = {
  activationMode?: "automatic" | "manual";
  dir?: "ltr" | "rtl";
  unmountOnHide?: boolean;
};

const props = withDefaults(defineProps<Omit<SandboxProps, "files"> & RekaProps>(), {
  // Or Vue reads an absent boolean as `false`.
  unmountOnHide: true,
});

const files = ref({
  "index.html": `<!doctype html>
<html lang="en">
  <head>
    <title>Counter</title>
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body>
    <h1>Click counter</h1>
    <p>Edit a file, then open Preview to run it.</p>
    <button id="count">Clicked 0 times</button>
    <script src="script.js"><\/script>
  </body>
</html>`,
  "script.js": `const button = document.getElementById("count");
let count = 0;

button.addEventListener("click", () => {
  count++;
  button.textContent = \`Clicked \${count} times\`;
  console.log("count", count);
});`,
  "styles.css": `body {
  font-family: system-ui, sans-serif;
  padding: 24px;
}

button {
  padding: 8px 12px;
  cursor: pointer;
}`,
});
</script>

<template>
  <Sandbox v-model:files="files" v-bind="props" class="max-w-2xl" />
</template>
