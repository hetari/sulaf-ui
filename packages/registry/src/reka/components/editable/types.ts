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

type TriggerButtonProps = {
  variant?: ButtonVariants["variant"];
  size?: ButtonVariants["size"];
};

export type EditableProps = EditableRootProps & WithClass;
export type EditableEmits = EditableRootEmits;
export type EditableAreaProps = RekaEditableAreaProps & WithClass;
export type EditablePreviewProps = RekaEditablePreviewProps & WithClass;
export type EditableInputProps = RekaEditableInputProps & WithClass;
export type EditableEditTriggerProps = RekaEditableEditTriggerProps &
  TriggerButtonProps &
  WithClass;
export type EditableSubmitTriggerProps = RekaEditableSubmitTriggerProps &
  TriggerButtonProps &
  WithClass;
export type EditableCancelTriggerProps = RekaEditableCancelTriggerProps &
  TriggerButtonProps &
  WithClass;
