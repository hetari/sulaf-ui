import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "swap",
  title: "Swap",
  categories: ["actions"],
  description:
    "Swaps between two states on click or hover, with fade, rotate, flip and scale animations.",
  meta: {
    docs: {
      whenToUse: [
        "An icon that toggles between two states, such as sun and moon, or copy and check.",
      ],
      anatomy: `<Swap>
  <SwapOn />
  <SwapOff />
</Swap>`,
      dataAttributes: [
        { part: "Swap", name: "data-slot", values: "swap" },
        { part: "Swap", name: "data-state", values: "on | off" },
        { part: "Swap", name: "data-animation", values: "fade | rotate | flip | scale" },
        { part: "Swap", name: "data-disabled", values: "present when disabled" },
        { part: "SwapOn", name: "data-slot", values: "swap-on" },
        { part: "SwapOn", name: "data-state", values: "on | off" },
        { part: "SwapOff", name: "data-slot", values: "swap-off" },
        { part: "SwapOff", name: "data-state", values: "on | off" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
        keys: [
          {
            key: "Enter / Space",
            description: "Swaps the state when `activation-mode` is `click`.",
          },
          { key: "Tab", description: "Moves focus to the swap when `activation-mode` is `click`." },
        ],
      },
    },
  },
});
