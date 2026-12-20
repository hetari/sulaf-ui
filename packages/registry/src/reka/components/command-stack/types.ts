import type { ListboxItemProps, ListboxRootProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

type WithClass = { class?: HTMLAttributes["class"] };

/** The checked items of each page, by page value. */
export type CommandStackValue = Record<string, string[]>;

export type CommandStackSelectionMode = "single" | "multiple";

export type CommandStackPageData = {
  label?: string;
  placeholder?: string;
};

export type CommandStackProps = Omit<ListboxRootProps, "modelValue" | "defaultValue" | "multiple"> &
  WithClass & {
    /** Shows `CommandStackBreadcrumb`. It is hidden by default. */
    showBreadcrumb?: boolean;
    /** Turns all animation off. Reduced motion is followed even when this is `false`. */
    disableAnimation?: boolean;
  };

export type CommandStackBreadcrumbProps = WithClass;

export type CommandStackInputProps = WithClass & {
  /** `default` is a boxed input. `line` is a flat input with a bottom border. */
  variant?: "default" | "line";
  /** Used when the open page has no `placeholder`. */
  placeholder?: string;
  disabled?: boolean;
};

export type CommandStackPageProps = {
  /** Id of the page. The first page is `root`. */
  value: string;
  /** Text shown in the breadcrumb and read out when the page opens. */
  label?: string;
  /** Placeholder of the input while the page is open. */
  placeholder?: string;
  /** Lets the items of this page be checked. */
  selectionMode?: CommandStackSelectionMode;
};

export type CommandStackItemProps = Omit<ListboxItemProps, "value"> &
  WithClass & {
    /**
     * Identifies the item. On a page with `selectionMode`, it is the checked value.
     * An item with `page` uses the page name by default.
     */
    value?: ListboxItemProps["value"];
    /** Page to open when the item is selected. */
    page?: string;
    /** Extra words the search matches. They are not shown. */
    keywords?: string[];
  };
