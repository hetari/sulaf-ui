import { describe, expect, it } from "vitest";

import { normalizeUiImports } from "./normalize";

describe("normalizeUiImports", () => {
  it("rewrites static, re-export and dynamic imports in ts files", () => {
    const code = `import { cn } from '@/lib/utils';\nexport * from "@/components/ui/button";\nconst m = import("@/x");`;
    expect(normalizeUiImports(code, "a.ts")).toBe(
      `import { cn } from '@sulaf/ui/lib/utils';\nexport * from "@sulaf/ui/components/ui/button";\nconst m = import("@sulaf/ui/x");`,
    );
  });

  it("leaves strings and comments that look like imports alone", () => {
    const code = `// import x from "@/nope"\nconst s = 'from "@/nope"';\n`;
    expect(normalizeUiImports(code, "a.ts")).toBe(code);
  });

  it("rewrites only the script blocks of a .vue file", () => {
    const code = `<script setup lang="ts">\nimport { cn } from "@/lib/utils";\n</script>\n<template><p>from "@/nope"</p></template>\n`;
    expect(normalizeUiImports(code, "A.vue")).toBe(
      `<script setup lang="ts">\nimport { cn } from "@sulaf/ui/lib/utils";\n</script>\n<template><p>from "@/nope"</p></template>\n`,
    );
  });
});
