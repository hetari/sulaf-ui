import type {
  PopoverAnchorProps,
  PopoverContentEmits,
  PopoverContentProps,
  PopoverRootEmits,
  PopoverRootProps,
  PopoverTriggerProps,
} from "reka-ui";
import type { DefineComponent, EmitsOptions, HTMLAttributes } from "vue";

type ShadcnPopoverContentProps = PopoverContentProps & { class?: HTMLAttributes["class"] };

type ShadcnPopoverPrimitive<Props, Emits extends EmitsOptions = {}> = DefineComponent<
  Props & Record<string, unknown>,
  {},
  {},
  {},
  {},
  {},
  {},
  Emits
>;

const componentPlaceholder = undefined as unknown as DefineComponent;

export const Popover = componentPlaceholder as unknown as ShadcnPopoverPrimitive<
  PopoverRootProps,
  PopoverRootEmits
>;
export const PopoverAnchor =
  componentPlaceholder as unknown as ShadcnPopoverPrimitive<PopoverAnchorProps>;
export const PopoverContent = componentPlaceholder as unknown as ShadcnPopoverPrimitive<
  ShadcnPopoverContentProps,
  PopoverContentEmits
>;
export const PopoverTrigger =
  componentPlaceholder as unknown as ShadcnPopoverPrimitive<PopoverTriggerProps>;
