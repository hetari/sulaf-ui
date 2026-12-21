import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "link-overlay",
  title: "Link Overlay",
  categories: ["actions"],
  description:
    "Makes a whole card clickable through one real link, while the buttons and links inside keep their own clicks.",
  meta: {
    docs: {
      whenToUse: ["A card that leads to one page and also holds its own buttons or links."],
      avoid: [
        "A card that only groups content: use the shadcn-vue card.",
        "A card where only the title is clickable: put a link in the title.",
      ],
      anatomy: `<LinkBox>
  <LinkOverlay />
</LinkBox>`,
      dataAttributes: [
        { part: "LinkBox", name: "data-slot", values: "link-box" },
        { part: "LinkOverlay", name: "data-slot", values: "link-overlay" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/link/",
        keys: [
          { key: "Tab", description: "Moves focus to the link, then to the other controls." },
          { key: "Enter", description: "Opens the link that has focus." },
        ],
      },
    },
  },
});
