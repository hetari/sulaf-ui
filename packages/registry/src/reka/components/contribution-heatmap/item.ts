import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "contribution-heatmap",
  title: "Contribution Heatmap",
  categories: ["data-display"],
  description:
    "GitHub-style activity calendar with month and weekday labels, tooltips, a legend, and keyboard navigation.",
  meta: {
    docs: {
      anatomy: `<Heatmap>
  <HeatmapHeader />
  <HeatmapContent>
    <HeatmapMain>
      <HeatmapMonths />
      <HeatmapWeekdays />
      <HeatmapGrid>
        <HeatmapRow>
          <HeatmapCell />
        </HeatmapRow>
      </HeatmapGrid>
    </HeatmapMain>
  </HeatmapContent>
  <HeatmapFooter>
    <HeatmapLegend />
  </HeatmapFooter>
</Heatmap>`,
      dataAttributes: [
        { part: "Heatmap", name: "data-slot", values: "contribution-heatmap" },
        { part: "HeatmapHeader", name: "data-slot", values: "contribution-heatmap-header" },
        { part: "HeatmapContent", name: "data-slot", values: "contribution-heatmap-content" },
        { part: "HeatmapMain", name: "data-slot", values: "contribution-heatmap-main" },
        { part: "HeatmapMonths", name: "data-slot", values: "contribution-heatmap-months" },
        { part: "HeatmapWeekdays", name: "data-slot", values: "contribution-heatmap-weekdays" },
        { part: "HeatmapGrid", name: "data-slot", values: "contribution-heatmap-grid" },
        { part: "HeatmapRow", name: "data-slot", values: "contribution-heatmap-row" },
        { part: "HeatmapCell", name: "data-slot", values: "contribution-heatmap-cell" },
        { part: "HeatmapCell", name: "data-level", values: "0 to the number of thresholds - 1" },
        { part: "HeatmapCell", name: "data-date", values: "YYYY-MM-DD" },
        { part: "HeatmapCell", name: "data-row | data-col", values: "Position in the grid" },
        { part: "HeatmapCell", name: "data-state", values: "open | closed" },
        { part: "HeatmapFooter", name: "data-slot", values: "contribution-heatmap-footer" },
        { part: "HeatmapLegend", name: "data-slot", values: "contribution-heatmap-legend" },
        {
          part: "Legend swatch",
          name: "data-slot",
          values: "contribution-heatmap-legend-item",
        },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/grid/",
        keys: [
          { key: "Tab / Shift + Tab", description: "Moves into and out of the grid." },
          {
            key: "Arrow keys",
            description: "Moves to the next day or week and shows its tooltip.",
          },
          { key: "Enter / Space", description: "Emits click:cell for the focused day." },
          { key: "Escape", description: "Closes the tooltip." },
        ],
      },
    },
  },
});
