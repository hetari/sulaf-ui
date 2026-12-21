export type Links = {
  github: string;
  x: string;
};

export type SiteConfig = {
  name: string;
  description: string;
  /** Where the docs site is served. `NUXT_SITE_URL` overrides it. */
  url: `https://${string}`;
  /** `owner/name` on GitHub. */
  repo: string;
  links: Links;
};

const repoUrl = "https://github.com/hetari/sulaf-ui";

export const siteConfig: SiteConfig = {
  name: "sulaf-ui",
  description:
    "A set of beautifully designed components that you can customize, extend, and build on. Start here then make it your own.",
  url: "https://sulaf-qzfg8h.cranl.net",
  repo: "hetari/sulaf-ui",
  links: {
    github: repoUrl,
    x: "https://x.com/hetaridev",
  },
};
