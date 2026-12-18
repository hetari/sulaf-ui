import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "rating",
  title: "Rating",
  categories: ["inputs"],
  description: "A star rating input with half values, keyboard support and an animated pop.",
  meta: {
    docs: {
      whenToUse: ["A score with stars, such as in reviews and feedback forms."],
      anatomy: `<Rating />`,
      dataAttributes: [
        { part: "Rating", name: "data-slot", values: "rating" },
        { part: "Rating", name: "data-slot", values: "rating-item" },
        { part: "Rating", name: "data-slot", values: "rating-step" },
        { part: "Rating", name: "data-state", values: "active on a filled step" },
        { part: "Rating", name: "data-disabled", values: "present when disabled" },
        { part: "Rating", name: "data-orientation", values: "horizontal | vertical" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/radio/",
        keys: [
          { key: "Tab", description: "Moves focus to the rating." },
          {
            key: "ArrowRight / ArrowLeft",
            description: "Moves one step and selects it. Wraps at both ends.",
          },
          {
            key: "ArrowDown / ArrowUp",
            description: 'With orientation="vertical", these replace the left and right arrows.',
          },
          { key: "Space", description: "Selects the focused step." },
          { key: "Home / End", description: "Moves focus to the first or last step." },
        ],
      },
    },
  },
});
