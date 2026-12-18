import type {
  ListboxRootEmits,
  ListboxRootProps,
  ListboxContentProps as RekaListboxContentProps,
  ListboxFilterEmits as RekaListboxFilterEmits,
  ListboxFilterProps as RekaListboxFilterProps,
  ListboxGroupLabelProps as RekaListboxGroupLabelProps,
  ListboxGroupProps as RekaListboxGroupProps,
  ListboxItemEmits as RekaListboxItemEmits,
  ListboxItemProps as RekaListboxItemProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

type WithClass = { class?: HTMLAttributes["class"] };

export type ListboxProps = ListboxRootProps &
  WithClass & {
    /** Turns all animation off. Reduced motion is followed even when this is `false`. */
    disableAnimation?: boolean;
  };
export type ListboxEmits = ListboxRootEmits;
export type ListboxContentProps = RekaListboxContentProps & WithClass;
export type ListboxFilterProps = RekaListboxFilterProps & WithClass;
export type ListboxFilterEmits = RekaListboxFilterEmits;
export type ListboxGroupProps = RekaListboxGroupProps & WithClass;
export type ListboxGroupLabelProps = RekaListboxGroupLabelProps & WithClass;
export type ListboxItemProps = RekaListboxItemProps & WithClass;
export type ListboxItemEmits = RekaListboxItemEmits;
