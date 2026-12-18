import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "circular-progress",
  title: "Circular Progress",
  categories: ["feedback"],
  description: "A ring that shows how far a task is, or spins while the length is unknown.",
  meta: {
    docs: {
      anatomy: `<CircularProgress>
  <CircularProgressIndicator>
    <CircularProgressTrack />
    <CircularProgressRange />
  </CircularProgressIndicator>
  <CircularProgressValueText />
</CircularProgress>`,
      dataAttributes: [
        { part: "CircularProgress", name: "data-slot", values: "circular-progress" },
        {
          part: "CircularProgressIndicator",
          name: "data-slot",
          values: "circular-progress-indicator",
        },
        { part: "CircularProgressTrack", name: "data-slot", values: "circular-progress-track" },
        { part: "CircularProgressRange", name: "data-slot", values: "circular-progress-range" },
        {
          part: "CircularProgressValueText",
          name: "data-slot",
          values: "circular-progress-value-text",
        },
        {
          part: "CircularProgress",
          name: "data-state",
          values: "indeterminate, loading, complete",
        },
        { part: "CircularProgress", name: "data-value", values: "the value, absent if unknown" },
        { part: "CircularProgress", name: "data-max", values: "the maximum" },
      ],
    },
  },
});
