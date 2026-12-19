import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "timer",
  title: "Timer",
  categories: ["controls"],
  description:
    "A countdown or a stopwatch, from days to milliseconds, with start, pause and reset buttons.",
  meta: {
    docs: {
      whenToUse: [
        "A countdown to the end of a sale, or a wait before a sign-in code can be sent again.",
        "A stopwatch for a lap time, or a focus session.",
      ],
      avoid: ["How much of a task is done: use the shadcn-vue progress."],
      anatomy: `<Timer :units="['minutes', 'seconds']">
  <TimerDisplay>
    <TimerUnit unit="minutes" />
    <TimerUnit unit="seconds" />
  </TimerDisplay>
  <TimerButton action="start" />
  <TimerButton action="pause" />
  <TimerButton action="reset" />
</Timer>`,
      dataAttributes: [
        { part: "Timer", name: "data-slot", values: "timer" },
        { part: "Timer", name: "data-state", values: "running | paused | completed" },
        { part: "TimerDisplay", name: "data-slot", values: "timer-display" },
        {
          part: "TimerUnit",
          name: "data-unit",
          values: "days | hours | minutes | seconds | milliseconds",
        },
        {
          part: "TimerButton",
          name: "data-slot",
          values: "timer-start | timer-pause | timer-reset",
        },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
        keys: [
          { key: "Tab", description: "Moves focus between the buttons." },
          { key: "Enter / Space", description: "Starts, pauses or resets the timer." },
        ],
      },
    },
  },
});
