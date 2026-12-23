import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "iphone",
  title: "iPhone",
  categories: ["mockups"],
  description:
    "An iPhone frame for an app screenshot, a screen recording or a screen built in markup.",
  meta: {
    docs: {
      whenToUse: [
        "An iOS app screenshot, screen recording or screen built in markup needs a phone around it.",
      ],
      avoid: ["An Android app: use android.", "A website: use browser."],
      anatomy: `<Iphone />`,
      dataAttributes: [
        { part: "Iphone", name: "data-slot", values: "iphone, iphone-screen, iphone-island" },
      ],
    },
  },
});
