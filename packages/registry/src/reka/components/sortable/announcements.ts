import type { Accessibility, Draggable } from "@dnd-kit/dom";
import { isSortable } from "@dnd-kit/dom/sortable";

import type { SortableOrientation } from "./types";

type Announcements = NonNullable<
  NonNullable<ConstructorParameters<typeof Accessibility>[1]>["announcements"]
>;

export const orientationKeys: Record<SortableOrientation, string> = {
  vertical: "up and down arrow keys",
  horizontal: "left and right arrow keys",
  mixed: "arrow keys",
};

type Options = {
  total: () => number;
  label: (id: Draggable["id"]) => string;
  orientation: () => SortableOrientation;
};

export function createScreenReaderInstructions(orientation: SortableOrientation) {
  return {
    draggable: `To pick up an item, press Space or Enter. Use the ${orientationKeys[orientation]} to move it, Space or Enter to drop it, or Escape to cancel.`,
  };
}

export function createAnnouncements({ total, label, orientation }: Options): Announcements {
  const position = (index: number) => `position ${index + 1} of ${total()}`;
  let lastIndex: number | undefined;

  return {
    dragstart({ operation: { source } }) {
      if (!isSortable(source)) return;
      lastIndex = source.index;
      return `Grabbed ${label(source.id)}, ${position(source.index)}. Use the ${orientationKeys[orientation()]} to move it, Space or Enter to drop it, or Escape to cancel.`;
    },
    dragover({ operation: { source } }) {
      if (!isSortable(source) || source.index === lastIndex) return;
      lastIndex = source.index;
      return `${label(source.id)}, ${position(source.index)}.`;
    },
    dragend({ operation: { source }, canceled }) {
      if (!isSortable(source)) return;
      if (canceled) {
        return `Cancelled. ${label(source.id)} is back at ${position(source.initialIndex)}.`;
      }
      return `Dropped ${label(source.id)} at ${position(source.index)}.`;
    },
  };
}
