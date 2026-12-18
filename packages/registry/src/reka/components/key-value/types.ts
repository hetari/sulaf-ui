import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

type WithClass = { class?: HTMLAttributes["class"] };

export type KeyValuePair = { id: string; key: string; value: string };

export type KeyValueErrors = { key?: string; value?: string };

/** Returns an error message, or nothing when the text is valid. */
export type KeyValueValidator = (text: string, pair: KeyValuePair) => string | undefined | void;

export type KeyValueProps = PrimitiveProps &
  WithClass & {
    /** Most pairs the list can hold. */
    maxItems?: number;
    /** Fewest pairs the list keeps. The remove buttons stop at this number. */
    minItems?: number;
    /** Allow two pairs with the same key. */
    allowDuplicateKeys?: boolean;
    /** Trim keys and values when you leave a field, and when you paste. */
    trim?: boolean;
    /** Remove matching quotes around a pasted key or value. */
    stripQuotes?: boolean;
    validateKey?: KeyValueValidator;
    validateValue?: KeyValueValidator;
    disabled?: boolean;
    readonly?: boolean;
    /** Name sent with the form. The value is a JSON array of `{ key, value }`. */
    name?: string;
    /** Id of the form that owns the hidden input. */
    form?: string;
    /** Turns all animation off. Reduced motion is followed even when this is `false`. */
    disableAnimation?: boolean;
  };

export type KeyValueListProps = PrimitiveProps & WithClass;
export type KeyValueItemProps = PrimitiveProps & WithClass & { pair: KeyValuePair };
export type KeyValueInputProps = WithClass;
export type KeyValueErrorProps = PrimitiveProps & WithClass & { field: "key" | "value" };
export type KeyValueButtonProps = PrimitiveProps &
  WithClass & {
    variant?: ButtonVariants["variant"];
    size?: ButtonVariants["size"];
  };
