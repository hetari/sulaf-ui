/** Keys for manual-install discovery without bundling `?raw` TS into the Nitro server. */
const itemPathGlob = import.meta.glob(
  [
    "../components/**/*.{vue,ts}",
    "../ui/**/*.{vue,ts}",
    "../hooks/**/*.{vue,ts}",
    "../shared/**/*.{vue,ts}",
    "../lib/**/*.{vue,ts}",
    "!../**/item.ts",
  ],
  { import: "default" },
);

export const itemSourceKeys = Object.keys(itemPathGlob);
