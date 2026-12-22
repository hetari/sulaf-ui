import type { TabsRootProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

/** File names and their code. `index.html` is the page. */
export type SandboxFiles = Record<string, string>;

export type SandboxTab = "code" | "preview";

/** One line that the page wrote to its console. */
export type SandboxLog = {
  level: "log" | "info" | "debug" | "warn" | "error";
  text: string;
};

// `orientation` and `asChild` are left out: the layout is a column of its own parts.
export interface SandboxProps extends Pick<TabsRootProps, "activationMode"> {
  /** The element or component to render as. */
  as?: TabsRootProps["as"];
  /** Reading direction. Defaults to the one of the app. */
  dir?: TabsRootProps["dir"];
  /** Remove the closed Code or Preview tab from the page. The file tabs are not affected. */
  unmountOnHide?: boolean;
  /** The files, in the order of their tabs. Use with `v-model:files`. */
  files?: SandboxFiles;
  /** The open tab. Use with `v-model:tab`. @default "code" */
  tab?: SandboxTab;
  /** The open file. Defaults to the first one. Use with `v-model:file`. */
  file?: string;
  class?: HTMLAttributes["class"];
}

export type SandboxEmits = {
  /** A file was edited. */
  "update:files": [files: SandboxFiles];
  /** Another tab opened. */
  "update:tab": [tab: SandboxTab];
  /** Another file opened. */
  "update:file": [file: string];
};

export type SandboxPreviewProps = {
  /** The files to run. */
  files: SandboxFiles;
};
