import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "credit-card",
  title: "Credit Card",
  categories: ["data-display"],
  description:
    "A payment card in the colors of its network, with a chip, number, name and expiry, that flips to show the security code.",
  // z.creditCard() is new in zod 4, so the install must not take zod 3.
  dependencies: ["zod@^4.6.5"],
  meta: {
    docs: {
      whenToUse: [
        "A checkout form needs a live preview of the card the user types.",
        "A wallet or billing page shows a saved card.",
        "A form checks the format of a card number, with `cardNumberSchema`.",
      ],
      avoid: [
        "Collecting card details: it only displays them. Use your payment provider's fields.",
      ],
      anatomy: `<CreditCard />`,
      dataAttributes: [
        {
          part: "CreditCard",
          name: "data-slot",
          values:
            "credit-card, credit-card-front, credit-card-back, credit-card-chip, credit-card-number, credit-card-network, credit-card-stripe",
        },
        { part: "CreditCard", name: "data-state", values: "front | back" },
        { part: "CreditCard", name: "data-network", values: "visa | mastercard | amex | discover" },
        {
          part: "CreditCard",
          name: "data-variant",
          values: "brand | theme",
        },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
        keys: [
          { key: "Enter / Space", description: "Turns the card over, with `flippable`." },
          { key: "Tab", description: "Moves focus to the card, with `flippable`." },
        ],
      },
    },
  },
});
