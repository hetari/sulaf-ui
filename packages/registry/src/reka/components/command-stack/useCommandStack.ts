import { injectCommandStackContext } from "./context";

/** Reads and changes the pages, the search text and the checked items of the closest `CommandStack`. */
export function useCommandStack() {
  const { pages, activePage, search, value, pushPage, popPage, setPages, setValue } =
    injectCommandStackContext();

  return { pages, activePage, search, value, pushPage, popPage, setPages, setValue };
}
