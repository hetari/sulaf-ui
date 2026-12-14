import { describe, expect, it } from "vitest";

import { fixImport } from "./fix-import";
import { resolveSourcesConfig } from "./sources/resolve-config";

describe("fixImport display rewrite", () => {
  const adopterDisplay = resolveSourcesConfig({
    display: {
      ui: "@workspace/ui/",
      components: "@workspace/components/",
    },
  }).display;

  it("rewrites ui and components prefixes for the code tab", () => {
    const input = [
      'import { Button } from "@/components/ui/button"',
      'import Logo from "@/components/BrandLogo.vue"',
    ].join("\n");
    const output = fixImport(input, adopterDisplay);
    expect(output).toContain("@workspace/ui/button");
    expect(output).toContain("@workspace/components/BrandLogo.vue");
  });

  it("leaves composables, lib, and package-scoped imports unchanged", () => {
    const input = [
      'import { cn } from "@/lib/utils"',
      'import { useX } from "@/composables/useX"',
      'import { Slot } from "@radix-ui/react-slot"',
    ].join("\n");
    const output = fixImport(input, adopterDisplay);
    expect(output).toContain("@/lib/utils");
    expect(output).toContain("@/composables/useX");
    expect(output).toContain("@radix-ui/react-slot");
  });

  it("skips rewrites when display is cleared", () => {
    const input = 'import { Button } from "@/components/ui/button"';
    const cleared = resolveSourcesConfig({ display: {} }).display;
    expect(fixImport(input, cleared)).toBe(input);
  });

  it("keeps default prefixes when display is omitted", () => {
    const input = 'import { Button } from "@/components/ui/button"';
    expect(fixImport(input, resolveSourcesConfig().display)).toBe(input);
  });

  it("adds a trailing slash when display prefixes omit it", () => {
    const display = {
      ui: "@workspace/ui",
      components: "@workspace/components",
    };
    const input = [
      'import { Button } from "@/components/ui/button"',
      'import Logo from "@/components/BrandLogo.vue"',
    ].join("\n");
    const output = fixImport(input, display);
    expect(output).toContain("@workspace/ui/button");
    expect(output).toContain("@workspace/components/BrandLogo.vue");
  });

  it("does not apply the components prefix inside ui imports", () => {
    const display = resolveSourcesConfig({
      display: {
        ui: "@/components/ui/",
        components: "@workspace/components/",
      },
    }).display;
    const input = 'import { Button } from "@/components/ui/button"';
    expect(fixImport(input, display)).toBe('import { Button } from "@/components/ui/button"');
  });

  it("shows Sulaf imports as they land in the user's project", () => {
    const input = [
      'import { Button } from "@sulaf/ui/components/ui/button";',
      'import { cn } from "@sulaf/ui/lib/utils";',
      'import { Stepper } from "@sulaf/registry/reka/ui/stepper";',
      "import { useIsMac } from '@sulaf/registry/shared/hooks/use-is-mac/useIsMac';",
      'import type { BorderBeamProps } from "../../components/border-beam";',
      'import { useGithub } from "../../../shared/hooks/use-github";',
    ].join("\n");
    expect(fixImport(input, resolveSourcesConfig().display)).toBe(
      [
        'import { Button } from "@/components/ui/button";',
        'import { cn } from "@/lib/utils";',
        'import { Stepper } from "@/components/ui/stepper";',
        "import { useIsMac } from '@/composables/use-is-mac/useIsMac';",
        'import type { BorderBeamProps } from "@/components/border-beam";',
        'import { useGithub } from "@/composables/use-github";',
      ].join("\n"),
    );
  });
});
