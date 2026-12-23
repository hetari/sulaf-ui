import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "marquee",
  title: "Marquee",
  categories: ["animation"],
  description:
    "Content that scrolls in a loop, sideways or up and down. Set speed, gap, direction, and edge fade.",

  meta: {
    docs: {
      whenToUse: ["Logos, tags or reviews that scroll in a loop."],
      avoid: [
        "Content that people must read or use in full: only the first copy has working links, and the text moves.",
        "A backdrop of images behind a heading: use marquee-3d.",
        "Selecting items by dragging a box over them: use marquee-select.",
      ],
      anatomy: `<Marquee>
  Items
</Marquee>`,
      dataAttributes: [
        { part: "Marquee", name: "data-slot", values: "marquee" },
        { part: "Marquee", name: "data-orientation", values: "horizontal | vertical" },
        { part: "Marquee", name: "data-reverse", values: "present when reversed" },
        { part: "Marquee", name: "data-paused", values: "present when paused" },
        { part: "Marquee", name: "data-slowing", values: "present while slowing to a stop" },
        { part: "Marquee", name: "data-fade", values: "present when the ends fade" },
        {
          part: "Marquee",
          name: "data-disable-animation",
          values: "present when animation is off",
        },
      ],
    },
  },
});
