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

export type EditableProps = Omit<EditableRootProps, "activationMode" | "submitMode" | "id"> &
  WithClass & {
    /** What starts editing. `none` leaves it to `EditableEditTrigger`. */
    activationMode?: EditableRootProps["activationMode"];
    /** What saves the change. `none` leaves it to `EditableSubmitTrigger`. */
    submitMode?: EditableRootProps["submitMode"];
    /** Id of the root. Point a `<label for>` at it. */
    id?: EditableRootProps["id"];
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
