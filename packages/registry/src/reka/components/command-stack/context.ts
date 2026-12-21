import { createContext } from "reka-ui";
import type { ComputedRef, Ref } from "vue";

import type { CommandStackPageData, CommandStackSelectionMode, CommandStackValue } from "./types";
import type { CommandStackEnterOptions } from "./useCommandStackMotion";

export const DEFAULT_ROOT_PAGE = "root";

export type CommandStackContext = {
  pages: Ref<string[]>;
  activePage: ComputedRef<string>;
  isNested: ComputedRef<boolean>;
  showBreadcrumb: ComputedRef<boolean>;
  search: Ref<string>;
  value: Ref<CommandStackValue>;
  pageData: Map<string, CommandStackPageData>;
  isLoading: ComputedRef<boolean>;
  disableAnimation: Readonly<Ref<boolean | undefined>>;
  /** Plays the entrance of an element. Does nothing with `disableAnimation`. */
  enter: (element: Element | null | undefined, options?: CommandStackEnterOptions) => void;
  pushPage: (page: string) => void;
  popPage: () => void;
  setPages: (pages: string[]) => void;
  setValue: (value: CommandStackValue) => void;
  selectItem: (page: string, itemValue: string, mode: CommandStackSelectionMode) => void;
  registerPage: (page: string, data: CommandStackPageData) => () => void;
  registerLoading: () => () => void;
};

export type CommandStackPageContext = {
  value: string;
  selectionMode: ComputedRef<CommandStackSelectionMode | undefined>;
};

export const [injectCommandStackContext, provideCommandStackContext] =
  createContext<CommandStackContext>("CommandStack");

export const [injectCommandStackPageContext, provideCommandStackPageContext] =
  createContext<CommandStackPageContext>("CommandStackPage");
