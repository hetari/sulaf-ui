import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "card-group",
  title: "Card Group",
  categories: ["layout"],
  description:
    "A pile of cards, in an isometric view, a fan, a cascade, a stack or a wallet, that spreads on hover and brings the card you click to the top.",
  meta: {
    docs: {
      whenToUse: ["Three to six cards shown as one object, such as a wallet or a set of plans."],
      avoid: [
        "A pile of notifications that fans out into a list: use stack.",
        "Cards the user reads or compares: lay them out flat.",
      ],
      anatomy: `<CardGroup>
  <CardGroupCard />
  <CardGroupCard />
</CardGroup>`,
      dataAttributes: [
        { part: "CardGroup", name: "data-slot", values: "card-group, card-group-item" },
        { part: "CardGroupCard", name: "data-slot", values: "card-group-card" },
        { part: "CardGroup", name: "data-state", values: "expanded | collapsed" },
        {
          part: "CardGroup",
          name: "data-variant",
          values: "isometric | fan | cascade | stack | wallet",
        },
      ],
    },
  },
});
