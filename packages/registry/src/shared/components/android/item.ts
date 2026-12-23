import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "android",
  title: "Android",
  categories: ["mockups"],
  description:
    "An Android phone frame for an app screenshot, a screen recording or a screen built in markup.",
  meta: {
    docs: {
      whenToUse: [
        "An Android app screenshot, screen recording or screen built in markup needs a phone around it.",
      ],
      avoid: ["An iOS app: use iphone.", "A website: use browser."],
      anatomy: `<Android />`,
      dataAttributes: [
        { part: "Android", name: "data-slot", values: "android, android-screen, android-camera" },
      ],
    },
  },
});
