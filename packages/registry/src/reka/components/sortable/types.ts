import type { UniqueIdentifier } from "@dnd-kit/abstract";
import type { DragDropProviderProps, DragOverlayProps } from "@dnd-kit/vue";
import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

type WithClass = { class?: HTMLAttributes["class"] };

export type { UniqueIdentifier };

export type SortableOrientation = "vertical" | "horizontal" | "mixed";

export type SortableProps<T = unknown> = {
  /** Your own dnd-kit manager. */
  manager?: DragDropProviderProps["manager"];
  /** Sensors that start a drag. Pointer and keyboard by default, and a handle drags at once. */
  sensors?: DragDropProviderProps["sensors"];
  /** Replaces the plugins, and so the screen reader text. */
  plugins?: DragDropProviderProps["plugins"];
  /** Replaces the axis lock and the rubber band at the edges of the content. */
  modifiers?: DragDropProviderProps["modifiers"];
  /** Direction of the list. It sets the axis lock and the keys in the screen reader text. */
  orientation?: SortableOrientation;
  /** Returns the unique id of an item. Required when the items are objects. */
  getItemValue?: (item: T) => UniqueIdentifier;
  /** Returns the name that screen readers say for an item. Defaults to its id. */
  getItemLabel?: (item: T) => string;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
};

export type SortableContentProps = PrimitiveProps & WithClass;

export type SortableItemProps = PrimitiveProps &
  WithClass & {
    /** Unique id of the item. It must match the id that `getItemValue` returns. */
    value: UniqueIdentifier;
    /** Blocks dragging and dropping. */
    disabled?: boolean;
  };

export type SortableItemHandleProps = PrimitiveProps &
  WithClass & {
    /** Blocks dragging from this handle. Defaults to the `disabled` of the item. */
    disabled?: boolean;
  };

export type SortableOverlayProps = DragOverlayProps & WithClass;
