import type { ButtonVariants } from "@sulaf/ui/components/ui/button";
import type {
  EditableRootEmits,
  EditableRootProps,
  EditableAreaProps as RekaEditableAreaProps,
  EditableCancelTriggerProps as RekaEditableCancelTriggerProps,
  EditableEditTriggerProps as RekaEditableEditTriggerProps,
  EditableInputProps as RekaEditableInputProps,
  EditablePreviewProps as RekaEditablePreviewProps,
  EditableSubmitTriggerProps as RekaEditableSubmitTriggerProps,
} from "reka-ui";
import type { HTMLAttributes } from "vue";

type WithClass = { class?: HTMLAttributes["class"] };

type TriggerProps = WithClass & {
  /** Style of the button. */
  variant?: ButtonVariants["variant"];
  /** Size of the button. */
  size?: ButtonVariants["size"];
};

export type EditableProps = EditableRootProps &
  WithClass & {
    /** Turns all animation off. Reduced motion is followed even when this is `false`. */
    disableAnimation?: boolean;
  };
export type EditableEmits = EditableRootEmits;
export type EditableAreaProps = RekaEditableAreaProps & WithClass;
export type EditablePreviewProps = RekaEditablePreviewProps & WithClass;
export type EditableInputProps = RekaEditableInputProps & WithClass;
export type EditableEditTriggerProps = RekaEditableEditTriggerProps & TriggerProps;
export type EditableSubmitTriggerProps = RekaEditableSubmitTriggerProps & TriggerProps;
export type EditableCancelTriggerProps = RekaEditableCancelTriggerProps & TriggerProps;
