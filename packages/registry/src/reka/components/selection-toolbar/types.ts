import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { MaybeElement } from "@vueuse/core";
import type {
  PopoverContentProps,
  ToolbarButtonProps,
  ToolbarRootProps,
  ToolbarSeparatorProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

import type { SelectionCommand } from "./useSelectionCommand";

type WithClass = { class?: HTMLAttributes["class"] };

export type SelectionToolbarProps = Omit<PopoverContentProps, "reference"> &
  Pick<ToolbarRootProps, "dir" | "loop"> &
  WithClass & {
    /** Shows the toolbar. Use `v-model:open`. Without it, the selection decides. */
    open?: boolean;
    /**
     * Limits selection detection to this element or component.
     * Leave it out to watch the whole document. `null` waits for the element.
     */
    container?: MaybeElement | null;
    /** A key combination that moves focus to the toolbar, such as `Control+Shift+F8`. `false` turns it off. */
    focusShortcut?: string | false;
    /** Turns all animation off. Reduced motion is followed even when this is `false`. */
    disableAnimation?: boolean;
  };

export type SelectionToolbarEmits = {
  /** The toolbar opened or closed. */
  "update:open": [open: boolean];
  /** The trimmed selected text, or an empty string when the selection is cleared. */
  selectionChange: [text: string];
};

export type SelectionToolbarItemProps = Omit<ToolbarButtonProps, "disabled"> &
  WithClass & {
    /** Skips the item in keyboard movement. */
    disabled?: ToolbarButtonProps["disabled"];
    /** Style of the button. */
    variant?: ButtonVariants["variant"];
    /** Size of the button. */
    size?: ButtonVariants["size"];
    /** Runs a built-in action on the selection. In an editable area it uses the browser editing commands. In plain text it wraps the selection in `<strong>`, `<em>`, `<u>`, `<s>` or `<a>`, and a second click removes it. `link` asks for a URL. `copy` shows a check mark when the copy worked, and tells screen readers. */
    command?: SelectionCommand;
  };

export type SelectionToolbarItemEmits = {
  /** The user ran the item. The first value is the selected text. */
  select: [text: string, event: MouseEvent];
};

export type SelectionToolbarSeparatorProps = ToolbarSeparatorProps & WithClass;

/** A rectangle source that follows the selected range. */
export interface SelectionReference {
  getBoundingClientRect: () => DOMRect;
  contextElement?: Element;
}
