import { mount } from "@vue/test-utils";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent } from "vue";

import { Kanban, KanbanBoard, KanbanColumn, KanbanItem, KanbanOverlay } from ".";

function setup(disableAnimation: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({
    matches: false,
    media: query,
    addEventListener: () => {},
    removeEventListener: () => {},
  }));

  return mount(
    defineComponent({
      components: { Kanban, KanbanBoard, KanbanColumn, KanbanItem, KanbanOverlay },
      setup: () => ({ disableAnimation }),
      template: `
        <Kanban :model-value="{ todo: ['a'] }" :disable-animation="disableAnimation">
          <KanbanBoard>
            <KanbanColumn value="todo"><KanbanItem value="a">a</KanbanItem></KanbanColumn>
          </KanbanBoard>
          <KanbanOverlay />
        </Kanban>`,
    }),
  );
}

describe("Kanban", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("renders each column as a named group", () => {
    const column = setup(false).find('[data-slot="kanban-column"]');
    expect(column.attributes("role")).toBe("group");
    expect(column.attributes("aria-label")).toBe("todo");
  });

  it("lifts the overlay only without disableAnimation", () => {
    const lift = "motion-safe:data-dnd-dragging:not-data-dnd-dropping:*:rotate-2";
    expect(setup(false).find('[data-slot="kanban-overlay"]').classes()).toContain(lift);
    expect(setup(true).find('[data-slot="kanban-overlay"]').classes()).not.toContain(lift);
  });
});
