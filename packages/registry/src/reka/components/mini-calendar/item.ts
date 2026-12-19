import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "mini-calendar",
  title: "Mini Calendar",
  categories: ["date-time"],
  description:
    "A strip of days between two arrows that page through them, for picking a day close to today.",
  meta: {
    docs: {
      whenToUse: [
        "Picking a day close at hand, such as a delivery slot, a class this week or an appointment.",
      ],
      avoid: ["The day can be weeks or months away: use calendar, or date-field in a form."],
      anatomy: `<MiniCalendar>
  <MiniCalendarPrev />
  <MiniCalendarDays />
  <MiniCalendarNext />
</MiniCalendar>`,
      dataAttributes: [
        { part: "MiniCalendar", name: "data-disabled", values: "present when disabled" },
        { part: "MiniCalendarDay", name: "data-state", values: "on | off" },
        { part: "MiniCalendarDay", name: "data-today", values: "present on today" },
        { part: "MiniCalendarDay", name: "data-disabled", values: "present when disabled" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
        keys: [
          { key: "Tab", description: "Moves between the arrows and the days." },
          { key: "ArrowRight / ArrowDown", description: "Moves to the next day." },
          { key: "ArrowLeft / ArrowUp", description: "Moves to the previous day." },
          { key: "Home / End", description: "Moves to the first or last day on screen." },
          { key: "Space / Enter", description: "Picks the focused day, or presses an arrow." },
        ],
      },
    },
  },
});
