export type Links = {
  github: string;
  x: string;
  githubAPI: string;
};

export type SiteConfig = {
  name: string;
  description: string;
  url: `https://github.com/${string}`;
  links: Links;
};

const repoUrl = "https://github.com/hetari/sulaf-ui" satisfies SiteConfig["url"];

export const siteConfig: SiteConfig = {
  name: "sulaf-ui",
  description:
    "A set of beautifully designed components that you can customize, extend, and build on. Start here then make it your own.",
  url: repoUrl,
  links: {
    github: repoUrl,
    x: "https://x.com/hetaridev",
    githubAPI: "https://api.github.com/repos/hetari/sulaf-ui",
  },
};
