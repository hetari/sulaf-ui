import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "browser",
  title: "Browser",
  categories: ["mockups"],
  description:
    "A browser window to frame a website screenshot, a screen recording or a live page, with the URL you choose.",
  meta: {
    docs: {
      whenToUse: [
        "A website or web app shown in a browser window, in a hero, a changelog or a case study.",
      ],
      avoid: ["A screen of a mobile app: use iphone or android."],
      dataAttributes: [
        { part: "Browser", name: "data-slot", values: "browser" },
        { part: "Browser", name: "data-mode", values: '"default" | "simple"' },
      ],
    },
  },
});
