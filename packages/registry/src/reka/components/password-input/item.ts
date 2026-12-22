import { defineItem } from "../../../../scripts/define";

export default defineItem({
  name: "password-input",
  title: "Password Input",
  categories: ["inputs"],
  description: "A password input with a button that shows or hides the password.",
  registryDependencies: ["@sulaf/hitbox"],
  meta: {
    docs: {
      whenToUse: ["A password field in a sign-in, sign-up or change password form."],
      avoid: ["One-time codes: use the shadcn-vue input-otp."],
      anatomy: `<PasswordInput />`,
      dataAttributes: [
        { part: "PasswordInput", name: "data-slot", values: "password-input" },
        { part: "PasswordInput", name: "data-visible", values: "present when shown as text" },
        { part: "PasswordInput", name: "data-disabled", values: "present when disabled" },
      ],
      a11y: {
        pattern: "https://www.w3.org/WAI/ARIA/apg/patterns/button/",
        keys: [
          { key: "Tab", description: "Moves focus from the input to the toggle button." },
          { key: "Enter / Space", description: "Shows or hides the password." },
        ],
      },
    },
  },
});
