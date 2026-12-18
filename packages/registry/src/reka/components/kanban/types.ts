import type { UniqueIdentifier } from "@dnd-kit/abstract";
import type { DragDropProviderProps, DragOverlayProps } from "@dnd-kit/vue";
import type { PrimitiveProps } from "reka-ui";
import type { HTMLAttributes } from "vue";

type WithClass = { class?: HTMLAttributes["class"] };

export type { UniqueIdentifier };

/** The items of each column. The key order is the column order. */
export type KanbanValue<T = unknown> = Record<string, T[]>;

export type KanbanDragType = "column" | "item";

export type KanbanProps<T = unknown> = {
  /** Your own dnd-kit manager. */
  manager?: DragDropProviderProps["manager"];
  /** Sensors that start a drag. Pointer and keyboard by default. */
  sensors?: DragDropProviderProps["sensors"];
  /** Replaces the plugins, and so the screen reader text. */
  plugins?: DragDropProviderProps["plugins"];
  /** Limits how things move, such as to one axis. */
  modifiers?: DragDropProviderProps["modifiers"];
  /** Returns the unique id of an item. Required when the items are objects. */
  getItemValue?: (item: T) => UniqueIdentifier;
  /** Returns the name that screen readers say for an item. Defaults to its id. */
  getItemLabel?: (item: T) => string;
  /** Returns the name of a column. Defaults to its id. */
  getColumnLabel?: (column: string) => string;
  /** Turns all animation off. Reduced motion is followed even when this is `false`. */
  disableAnimation?: boolean;
};

export type KanbanBoardProps = PrimitiveProps & WithClass;

export type KanbanColumnProps = PrimitiveProps &
  WithClass & {
    /** Key of the column in the model. It must differ from every item id. */
    value: string;
    /** Blocks dragging the column. Items can still be dropped in it. */
    disabled?: boolean;
  };

export type KanbanColumnHandleProps = PrimitiveProps &
  WithClass & {
    /** Blocks dragging from this handle. Defaults to the `disabled` of the column. */
    disabled?: boolean;
  };

export type KanbanItemProps = PrimitiveProps &
  WithClass & {
    /** Unique id of the item. It must match the id that `getItemValue` returns. */
    value: UniqueIdentifier;
    /** Blocks dragging and dropping. */
    disabled?: boolean;
  };

export type KanbanItemHandleProps = PrimitiveProps &
  WithClass & {
    /** Blocks dragging from this handle. Defaults to the `disabled` of the item. */
    disabled?: boolean;
  };

export type KanbanOverlayProps = DragOverlayProps & WithClass;
