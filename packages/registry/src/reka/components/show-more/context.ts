import { createContext } from "reka-ui";

import type { ShowMoreItemContext, ShowMoreRootContext } from "./types";

export const [useShowMoreRootContext, provideShowMoreRootContext] =
  createContext<ShowMoreRootContext>("ShowMore");

export const [useShowMoreItemContext, provideShowMoreItemContext] =
  createContext<ShowMoreItemContext>("ShowMoreItem");
