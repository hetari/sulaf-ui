import { flushPromises, mount } from "@vue/test-utils";
import { ConfigProvider } from "reka-ui";
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineComponent } from "vue";

import { Heatmap, HeatmapCell, HeatmapGrid, HeatmapHeader, HeatmapLegend, HeatmapRow } from ".";

// jsdom has no ResizeObserver; the tooltip popper needs one.
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe() {}
    unobserve() {}
    disconnect() {}
  },
);

const wrappers: { unmount: () => void }[] = [];
afterEach(() => {
  for (const wrapper of wrappers.splice(0)) wrapper.unmount();
  document.body.innerHTML = "";
});

// Thursday 1 January 2026 to Saturday 17 January 2026.
const start = new Date(2026, 0, 1);
const end = new Date(2026, 0, 17);
// The last count is after the range, so it is not part of the total.
const data = { "2026-01-01": 1, "2026-01-17": 40, "2026-02-01": 100 };

async function render(dir: "ltr" | "rtl" = "ltr", disableAnimation = false) {
  const onCell = vi.fn();
  wrappers.push(
    mount(
      defineComponent({
        components: {
          ConfigProvider,
          Heatmap,
          HeatmapCell,
          HeatmapGrid,
          HeatmapHeader,
          HeatmapLegend,
          HeatmapRow,
        },
        setup: () => ({ dir, disableAnimation, start, end, data, onCell }),
        template: `<ConfigProvider :dir="dir">
          <Heatmap
            :data="data"
            :start-date="start"
            :end-date="end"
            :disable-animation="disableAnimation"
            @click:cell="onCell"
          >
            <HeatmapHeader v-slot="{ totalContributions }">{{ totalContributions }} total</HeatmapHeader>
            <HeatmapGrid v-slot="{ cellGrid }">
              <HeatmapRow v-for="(row, i) in cellGrid" :key="i">
                <HeatmapCell v-for="cell in row" :key="cell.key" :cell="cell" />
              </HeatmapRow>
            </HeatmapGrid>
            <HeatmapLegend />
          </Heatmap>
        </ConfigProvider>`,
      }),
      { attachTo: document.body },
    ),
  );
  await flushPromises();
  return { onCell };
}

const find = (selector: string) => document.body.querySelector<HTMLElement>(selector);
const day = (date: string) => find(`[data-date="${date}"]`)!;

async function press(element: Element, key: string) {
  element.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true }));
  await flushPromises();
}

describe("Heatmap", () => {
  it("shows the days up to the end date and no later ones", async () => {
    await render();
    expect(day("2026-01-17")).not.toBeNull();
    expect(find('[data-date="2026-01-18"]')).toBeNull();
    expect(find('[data-slot="contribution-heatmap-header"]')!.textContent).toContain("41 total");
  });

  it("gives a day with one contribution a level above 0, and stops at the last level", async () => {
    await render();
    expect(day("2026-01-01").dataset.level).toBe("1");
    expect(day("2026-01-02").dataset.level).toBe("0");
    expect(day("2026-01-17").dataset.level).toBe("4");
    expect(day("2026-01-01").getAttribute("aria-label")).toBe("1 contribution on Jan 1, 2026");
  });

  it("emits click:cell for days, not for legend swatches", async () => {
    const { onCell } = await render();
    // Buttons, so that the browser turns Enter and Space into a click.
    expect(day("2026-01-01").tagName).toBe("BUTTON");
    day("2026-01-01").click();
    day("2026-01-17").click();
    find('[data-slot="contribution-heatmap-legend-item"]')!.click();

    expect(onCell.mock.calls.map(([cell]) => cell.key)).toEqual(["2026-01-01", "2026-01-17"]);
  });

  it.each([
    ["ltr", "ArrowRight"],
    ["rtl", "ArrowLeft"],
  ] as const)("moves the one tab stop to the next week in %s", async (dir, key) => {
    await render(dir);
    // The grid starts on Sunday 28 December 2025.
    const first = day("2025-12-28");
    expect(first.tabIndex).toBe(0);

    first.focus();
    await press(first, key);

    expect(document.activeElement).toBe(day("2026-01-04"));
    expect(day("2026-01-04").tabIndex).toBe(0);
    expect(first.tabIndex).toBe(-1);
  });

  const gridClass = () => find('[data-slot="contribution-heatmap-grid"]')!.className;

  it("draws the grid in, and keeps only the fade with reduced motion", async () => {
    await render();

    expect(gridClass()).toContain("motion-safe:[transition:clip-path_");
    expect(gridClass()).toContain("motion-reduce:[transition:opacity_");
    expect(day("2026-01-01").className).toContain("motion-safe:transition-[background-color]");
  });

  it("does not animate the grid or the days with disableAnimation", async () => {
    await render("ltr", true);

    expect(gridClass()).not.toContain("transition");
    expect(gridClass()).not.toContain("starting:");
    expect(day("2026-01-01").className).not.toContain("transition");
  });

  const tooltipClass = () => find('[data-slot="tooltip-content"]')!.className;

  // The animation is CSS, and jsdom has no media queries, so the classes are checked.
  async function hover(date: string) {
    vi.useFakeTimers();
    day(date).dispatchEvent(new MouseEvent("pointerenter"));
    await vi.advanceTimersByTimeAsync(250);
    vi.useRealTimers();
  }

  it("keeps only the fade of the tooltip with reduced motion", async () => {
    await render();
    await hover("2026-01-01");

    expect(tooltipClass()).toContain("motion-reduce:[--tw-enter-scale:1]!");
    expect(tooltipClass()).not.toContain("animate-none!");
  });

  it("does not animate the tooltip with disableAnimation", async () => {
    await render("ltr", true);
    await hover("2026-01-01");

    expect(tooltipClass()).toContain("animate-none!");
  });

  it("does not animate the tooltip of keyboard focus", async () => {
    await render();
    day("2026-01-01").focus();
    await flushPromises();

    expect(tooltipClass()).toContain("animate-none!");
  });
});
