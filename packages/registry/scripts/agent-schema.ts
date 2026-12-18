/**
 * The shape of the generated files under `dist/docs`: what the docs pages, their checks and the MCP
 * server read. No imports with side effects, so the docs app can load it.
 */
import type { Kind } from "./define";

export type PropApi = {
  name: string;
  type: string;
  required: boolean;
  default?: string;
  description: string;
  /** Declared in this repo, not by Reka UI or another package. */
  own: boolean;
};
export type MemberApi = { name: string; type: string; description: string };

export type ComponentApi = {
  name: string;
  props: PropApi[];
  events: MemberApi[];
  slots: MemberApi[];
  /** What a template ref gives. */
  exposed: MemberApi[];
  /** The component merges a `class` prop with `cn()`. */
  acceptsClass: boolean;
};

/** What users can import from an item, read from its source. Nothing here is written by hand. */
export type ItemApi = {
  components: ComponentApi[];
  /** Hooks and helper functions, with their signature. */
  functions: MemberApi[];
  /** Exported types that are not the props or events of a component. `type` is the declaration. */
  types: MemberApi[];
  /** Tailwind utilities of a style item, such as `hitbox-sm`. A `-*` takes a value. */
  utilities: string[];
  /** Every name that `index.ts` exports. */
  exports: { values: string[]; types: string[] };
};

/** A demo, as a user would write it. */
export type Example = { name: string; code: string };

/** Markdown that a docs page can include for an item. */
export type ItemReference = { api?: string; exports?: string };

/** The parts of an item's reference. The MCP server of the docs lets agents ask for some of them. */
export type AgentSections = {
  overview: string;
  installation: string;
  layout?: string;
  api?: string;
  styling?: string;
  accessibility?: string;
  example?: string;
};

/** One row of the index: enough to choose an item. */
export type AgentIndexEntry = {
  id: string;
  title: string;
  kind: Kind;
  category?: string;
  description: string;
  whenToUse: string[];
  avoid: string[];
  /** Every name users can import from it. */
  exports: string[];
};

/** Everything an agent can ask about one item. */
export type AgentItem = AgentIndexEntry & { sections: AgentSections; examples: Example[] };

export const SECTION_TITLES: Record<keyof AgentSections, string> = {
  overview: "Overview",
  installation: "Installation",
  layout: "Layout",
  api: "API Reference",
  styling: "Data attributes",
  accessibility: "Keyboard interactions",
  example: "Example",
};
