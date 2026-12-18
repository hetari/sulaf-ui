import type { Accessibility } from "@dnd-kit/dom";
import { isSortable } from "@dnd-kit/dom/sortable";

import type { UniqueIdentifier } from "./types";

type Announcements = NonNullable<
  NonNullable<ConstructorParameters<typeof Accessibility>[1]>["announcements"]
>;

type Options = {
  ids: () => Record<string, UniqueIdentifier[]>;
  columnLabel: (column: string) => string;
  itemLabel: (id: UniqueIdentifier) => string;
};

const CONTROLS = "Use the arrow keys to move it, Space or Enter to drop it, or Escape to cancel.";

export const screenReaderInstructions = {
  draggable: `To pick up a card or a column, press Space or Enter. ${CONTROLS}`,
};

export function createAnnouncements({ ids, columnLabel, itemLabel }: Options): Announcements {
  let last: string | undefined;

  const columnOf = (id: UniqueIdentifier) =>
    Object.keys(ids()).find((column) => ids()[column]!.includes(id));

  const position = (index: number, total: number) => `position ${index + 1} of ${total}`;

  /** Where `id` is, or where it lands when it is over `over`. */
  function place(id: UniqueIdentifier, over = id) {
    const all = ids();
    const column = String(over) in all ? String(over) : columnOf(over);
    if (column === undefined) return;
    const items = all[column]!;
    const total = items.includes(id) ? items.length : items.length + 1;
    const found = items.indexOf(String(over) === column ? id : over);
    return `${columnLabel(column)}, ${position(found === -1 ? items.length : found, total)}`;
  }

  const columnPlace = (index: number) => position(index, Object.keys(ids()).length);

  const nameOf = ({ id, type }: { id: UniqueIdentifier; type?: unknown }) =>
    type === "column" ? columnLabel(String(id)) : itemLabel(id);

  return {
    dragstart({ operation: { source } }) {
      if (!isSortable(source)) return;
      last = source.type === "column" ? columnPlace(source.index) : place(source.id);
      return `Grabbed ${nameOf(source)}, ${last}. ${CONTROLS}`;
    },
    dragover({ operation: { source, target } }) {
      if (!isSortable(source) || !target) return;
      const next =
        source.type === "column" ? columnPlace(source.index) : place(source.id, target.id);
      if (next === last) return;
      last = next;
      return `${nameOf(source)}, ${next}.`;
    },
    dragend({ operation: { source }, canceled }) {
      if (!isSortable(source)) return;
      if (canceled) return `Cancelled. ${nameOf(source)} is back in place.`;
      const next = source.type === "column" ? columnPlace(source.index) : place(source.id);
      return `Dropped ${nameOf(source)} at ${next}.`;
    },
  };
}
