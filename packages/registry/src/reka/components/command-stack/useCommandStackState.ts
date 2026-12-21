import { type Ref, computed, reactive, ref } from "vue";

import { type CommandStackContext, DEFAULT_ROOT_PAGE } from "./context";
import type { CommandStackPageData, CommandStackValue } from "./types";
import { useCommandStackMotion } from "./useCommandStackMotion";

/** Builds the state of one `CommandStack`. `useCommandStack` reads it back. */
export function useCommandStackState(
  pages: Ref<string[]>,
  value: Ref<CommandStackValue>,
  search: Ref<string>,
  showBreadcrumb: Ref<boolean | undefined>,
  disableAnimation: Ref<boolean | undefined>,
): CommandStackContext {
  const pageData = reactive(new Map<string, CommandStackPageData>());
  const loadingCount = ref(0);

  const activePage = computed(() => pages.value.at(-1) ?? DEFAULT_ROOT_PAGE);
  const isNested = computed(() => pages.value.length > 1);
  const isLoading = computed(() => loadingCount.value > 0);

  function setPages(next: string[]) {
    if (next.length === 0) return;
    pages.value = next;
  }

  function pushPage(page: string) {
    if (page === activePage.value) return;
    setPages([...pages.value, page]);
  }

  function popPage() {
    if (!isNested.value) return;
    setPages(pages.value.slice(0, -1));
  }

  function setValue(next: CommandStackValue) {
    value.value = next;
  }

  function selectItem(page: string, itemValue: string, mode: "single" | "multiple") {
    const selected = value.value[page] ?? [];
    const isSelected = selected.includes(itemValue);
    let next: string[];

    if (mode === "multiple") {
      next = isSelected ? selected.filter((item) => item !== itemValue) : [...selected, itemValue];
    } else {
      next = isSelected ? [] : [itemValue];
    }
    setValue({ ...value.value, [page]: next });
  }

  function registerPage(page: string, data: CommandStackPageData) {
    pageData.set(page, data);
    return () => {
      pageData.delete(page);
    };
  }

  function registerLoading() {
    loadingCount.value++;
    return () => {
      loadingCount.value--;
    };
  }

  return {
    pages,
    activePage,
    isNested,
    showBreadcrumb: computed(() => Boolean(showBreadcrumb.value)),
    search,
    value,
    pageData,
    isLoading,
    disableAnimation,
    enter: useCommandStackMotion(disableAnimation),
    pushPage,
    popPage,
    setPages,
    setValue,
    selectItem,
    registerPage,
    registerLoading,
  };
}
